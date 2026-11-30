import { useTranslation } from 'react-i18next'
import { formatEventDate } from '@/presentation/utils/formatEventStart'

interface Entry {
  id: string
  title: string
  startsAt: string
  allDay?: boolean
  locked?: boolean
}

interface PartyListProps {
  title: string
  entries: Entry[]
  onOpen: (id: string) => void
}

export function PartyList({ title, entries, onOpen }: PartyListProps) {
  const { t, i18n } = useTranslation()

  if (entries.length === 0) return null

  return (
    <section className="w-full flex flex-col gap-3">
      <h2 className="font-display text-lg font-bold text-cocoa">{title}</h2>
      <ul className="flex flex-col gap-2">
        {entries.map((e) => {
          // RecentsStore.blankLocked sets this when a read comes back locked, so a cached
          // entry can't leak a PIN-protected party's details on this list; refreshEntry
          // clears it again once an unlocked read repopulates the title/date.
          const locked = e.locked === true
          return (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => onOpen(e.id)}
                className="w-full text-left bg-white rounded-2xl shadow-[0_4px_16px_-4px_rgba(59,42,34,0.10)] px-5 py-4 flex flex-col gap-0.5 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-4px_rgba(59,42,34,0.16)] transition-all duration-150 cursor-pointer"
              >
                {locked ? (
                  <span className="font-display font-bold text-cocoa text-base leading-snug">
                    {t('host.pinGateTitle')}
                  </span>
                ) : (
                  <>
                    <span className="font-display font-bold text-cocoa text-base leading-snug">
                      {e.title}
                    </span>
                    <span className="font-body text-cocoa/60 text-sm">
                      {formatEventDate(e, i18n.language, { dateStyle: 'medium' })}
                    </span>
                  </>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
