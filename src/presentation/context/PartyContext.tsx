import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { RefreshPartyHandler } from '@/application/handlers/RefreshPartyHandler'
import type { PartySnapshot } from '@/domain/entities/Party'
import { RateLimitedError } from '@/domain/repositories/IPartyRepository'
import { RecentsStore } from '@/infrastructure/persistence/RecentsStore'
import { useContainer } from '@/presentation/context/ContainerProvider'
import { clearStoredPin, readStoredPin } from '@/presentation/context/EditPinContext'

/**
 * `deleted` and `unavailable` must never be confused: only a successful round trip can
 * report absence (`get_party` is a plain select, so "no row" arrives as HTTP 200 + null).
 * Anything that throws — paused project, no network, bad key — proves nothing about the
 * party. Even a confirmed `deleted` only offers to forget the party: the removal from this
 * device is the user's call, so a false positive can never wipe a list on its own.
 */
export type PartyStatus = 'loading' | 'ready' | 'deleted' | 'unavailable'

interface PartyState {
  snapshot: PartySnapshot | null
  version: number
  hasPin: boolean
  status: PartyStatus
  error: string | null
  /** The last read hit the PIN throttle (PT429) — show the gate with that message, not `error`. */
  rateLimited: boolean
  refresh: () => Promise<void>
  /** Drop this party from this device's lists. User-driven only — never automatic. */
  forget: () => void
}

const Ctx = createContext<PartyState | null>(null)

export function PartyProvider({
  partyId,
  recents,
  children,
}: {
  partyId: string
  recents?: RecentsStore
  children: ReactNode
}) {
  const container = useContainer()
  const defaultRecents = useMemo(() => new RecentsStore(), [])
  const recentsStore = recents ?? defaultRecents
  const [snapshot, setSnapshot] = useState<PartySnapshot | null>(null)
  const [version, setVersion] = useState(0)
  const [hasPin, setHasPin] = useState(false)
  const [status, setStatus] = useState<PartyStatus>('loading')
  const [error, setError] = useState<string | null>(null)
  const [rateLimited, setRateLimited] = useState(false)
  const refreshRef = useRef<(() => Promise<void>) | undefined>(undefined)
  const [loadedId, setLoadedId] = useState(partyId)

  // A new id starts from scratch, before anything renders: carrying the previous party's
  // status and hasPin over would mount the host dashboard unlocked around stale data
  // until the fetch lands.
  if (loadedId !== partyId) {
    setLoadedId(partyId)
    setStatus('loading')
    setSnapshot(null)
    setHasPin(false)
    setRateLimited(false)
  }

  useEffect(() => {
    let cancelled = false
    let latest = 0
    const handler = container.resolve<RefreshPartyHandler>('refreshParty')

    const doRefresh = async () => {
      const sentPin = readStoredPin(partyId)
      const ticket = ++latest
      // A read that a newer one has already overtaken would put stale data back on screen.
      const superseded = () => cancelled || ticket !== latest
      try {
        const row = await handler.execute(partyId, sentPin)
        if (superseded()) return
        if (row && row.locked) {
          // The stored PIN just proved wrong: forget it so the next load — this device's
          // own or anyone else's — doesn't keep spending failed attempts against it.
          if (sentPin !== null) clearStoredPin(partyId)
          // A cached recents entry must not go on showing a now-locked party's details.
          recentsStore.blankLocked(partyId)
        } else if (row) {
          // The party no longer has a PIN (e.g. the host just removed it): any leftover
          // stored value for it is meaningless now.
          if (!row.hasPin) clearStoredPin(partyId)
          // Repopulate whichever recents entry has this party, undoing an earlier blank.
          recentsStore.refreshEntry(partyId, {
            title: row.snapshot.event.title,
            startsAt: row.snapshot.event.startsAt,
            allDay: row.snapshot.event.allDay,
          })
        }
        setSnapshot(row && !row.locked ? row.snapshot : null)
        setVersion(row && !row.locked ? row.version : 0)
        setHasPin(row?.hasPin ?? false)
        setError(null)
        setRateLimited(false)
        setStatus(row ? 'ready' : 'deleted')
      } catch (e) {
        if (superseded()) return
        if (e instanceof RateLimitedError) {
          // Only a PIN-protected party's read can 429. Keep the stored PIN — it may well
          // be right, just throttled right now — and show the gate, not the offline screen.
          setSnapshot(null)
          setVersion(0)
          setHasPin(true)
          setError(null)
          setRateLimited(true)
          setStatus('ready')
          return
        }
        setError(e instanceof Error ? e.message : String(e))
        setRateLimited(false)
        // A failed refresh of a party already on screen must not blank it.
        setStatus((s) => (s === 'ready' ? 'ready' : 'unavailable'))
      }
    }

    refreshRef.current = doRefresh
    void doRefresh()

    return () => {
      cancelled = true
    }
  }, [container, partyId, recentsStore])

  const refresh = useCallback(async () => {
    if (refreshRef.current) await refreshRef.current()
  }, [])

  // Only this id: a build pointed at the wrong project would report every party absent,
  // and a blanket purge would then empty the whole list behind the user's back.
  const forget = useCallback(() => {
    recentsStore.removeJoined(partyId)
    recentsStore.removeHosted(partyId)
    clearStoredPin(partyId)
  }, [recentsStore, partyId])

  return (
    <Ctx.Provider
      value={{ snapshot, version, hasPin, status, error, rateLimited, refresh, forget }}
    >
      {children}
    </Ctx.Provider>
  )
}

// biome-ignore lint/style/useComponentExportOnlyModules: kept next to its provider
export function useParty(): PartyState {
  const s = useContext(Ctx)
  if (!s) throw new Error('useParty must be used within PartyProvider')
  return s
}
