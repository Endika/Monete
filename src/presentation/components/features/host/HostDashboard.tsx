import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isEditPin } from '@/application/dtos/SetEditPinDTO'
import type { DeletePartyHandler } from '@/application/handlers/DeletePartyHandler'
import type { EditPartyDetailsHandler } from '@/application/handlers/EditPartyDetailsHandler'
import type { RemoveQuestionHandler } from '@/application/handlers/RemoveQuestionHandler'
import type { RemoveRsvpHandler } from '@/application/handlers/RemoveRsvpHandler'
import type { SetEditPinHandler } from '@/application/handlers/SetEditPinHandler'
import type { SubmitRsvpHandler } from '@/application/handlers/SubmitRsvpHandler'
import type { UpdateRsvpHandler } from '@/application/handlers/UpdateRsvpHandler'
import type { UpsertQuestionHandler } from '@/application/handlers/UpsertQuestionHandler'
import type { Question } from '@/domain/entities/Party'
import { RecentsStore } from '@/infrastructure/persistence/RecentsStore'
import { Button } from '@/presentation/components/common/Button'
import { ErrorBanner } from '@/presentation/components/common/ErrorBanner'
import { Input } from '@/presentation/components/common/Input'
import { Modal } from '@/presentation/components/common/Modal'
import type { RsvpInput } from '@/presentation/components/features/guest/RsvpForm'
import { RsvpForm } from '@/presentation/components/features/guest/RsvpForm'
import { HeadcountView } from '@/presentation/components/features/host/HeadcountView'
import { PartyDetailsForm } from '@/presentation/components/features/host/PartyDetailsForm'
import { QuestionBuilder } from '@/presentation/components/features/host/QuestionBuilder'
import { PinGate } from '@/presentation/components/features/security/PinGate'
import { useContainer } from '@/presentation/context/ContainerProvider'
import { clearStoredPin, EditPinProvider, useEditPin } from '@/presentation/context/EditPinContext'
import { useParty } from '@/presentation/context/PartyContext'
import { whatsAppShareUrl } from '@/presentation/utils/shareWhatsApp'
import { errorCode, messageForError } from '@/presentation/utils/writeError'

interface HostDashboardProps {
  partyId: string
  recents?: RecentsStore
}

function SectionCard({
  children,
  accent,
}: {
  children: React.ReactNode
  accent?: 'banana' | 'mint' | 'sky' | 'grape' | 'raspberry'
}) {
  const borderMap: Record<string, string> = {
    banana: 'border-l-banana',
    mint: 'border-l-mint',
    sky: 'border-l-sky',
    grape: 'border-l-grape',
    raspberry: 'border-l-raspberry',
  }
  const border = accent ? borderMap[accent] : ''
  return (
    <div
      className={`bg-white rounded-3xl shadow-[0_4px_20px_-4px_rgba(59,42,34,0.10)] p-6 ${accent ? `border-l-4 ${border}` : ''}`}
    >
      {children}
    </div>
  )
}

type FormState = null | { mode: 'add' } | { mode: 'edit'; rsvpId: string }

export function HostDashboard({ partyId, recents }: HostDashboardProps) {
  const { hasPin, status, snapshot, rateLimited, refresh } = useParty()

  // Never mount before hasPin/snapshot are known — it would flash the dashboard unlocked.
  if (status !== 'ready') return null

  return (
    <EditPinProvider partyId={partyId}>
      {snapshot ? (
        <HostDashboardInner partyId={partyId} recents={recents} />
      ) : (
        <PinGate partyId={partyId} hasPin={hasPin} rateLimited={rateLimited} onUnlocked={refresh}>
          {null}
        </PinGate>
      )}
    </EditPinProvider>
  )
}

function HostDashboardInner({ partyId, recents }: HostDashboardProps) {
  const { t } = useTranslation()
  const { snapshot, hasPin, refresh } = useParty()
  const { pin: editPin, setPin: setEditPin } = useEditPin()
  const container = useContainer()
  const defaultRecents = useMemo(() => new RecentsStore(), [])
  const recentsStore = recents ?? defaultRecents
  const [error, setError] = useState<string | null>(null)
  const [newPin, setNewPin] = useState('')
  const [pinSaved, setPinSaved] = useState(false)
  const [formState, setFormState] = useState<FormState>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (!snapshot) return null

  const handleError = (err: unknown) => {
    setError(messageForError(t, err))
    // The remembered PIN just went stale (e.g. rotated elsewhere): refresh so the
    // locked read clears it and this swaps back to the gate instead of staying stuck.
    if (errorCode(err) === 'WRONG_PIN') void refresh()
  }

  const handleSaveDetails = async (details: {
    title: string
    venueName: string
    address: string
    startsAt: string
    endsAt: string | null
    requirements: string
    allDay?: boolean
    lat: number | null
    lng: number | null
  }) => {
    try {
      await container
        .resolve<EditPartyDetailsHandler>('editPartyDetails')
        .execute({ partyId, ...details, allDay: details.allDay ?? false, pin: editPin })
      await refresh()
      // keep the local "my events" list snapshot in sync with the edited details
      recentsStore.updateHosted(partyId, {
        title: details.title,
        startsAt: details.startsAt,
        allDay: details.allDay ?? false,
      })
    } catch (err) {
      handleError(err)
      throw err
    }
  }

  const handleUpsertQuestion = async (q: Omit<Question, 'id'> & { questionId?: string }) => {
    try {
      await container
        .resolve<UpsertQuestionHandler>('upsertQuestion')
        .execute({ partyId, ...q, pin: editPin })
      await refresh()
    } catch (err) {
      handleError(err)
      throw err
    }
  }

  const handleRemoveQuestion = async (questionId: string) => {
    try {
      await container
        .resolve<RemoveQuestionHandler>('removeQuestion')
        .execute({ partyId, questionId, pin: editPin })
      await refresh()
    } catch (err) {
      handleError(err)
    }
  }

  const handleSetPin = async () => {
    try {
      await container
        .resolve<SetEditPinHandler>('setEditPin')
        .execute({ partyId, pin: newPin, currentPin: editPin })
      // Adopt the new PIN for the session so subsequent edits keep working.
      setEditPin(newPin)
      setNewPin('')
      await refresh()
      setPinSaved(true)
    } catch (err) {
      handleError(err)
    }
  }

  const handleRemovePin = async () => {
    try {
      await container
        .resolve<SetEditPinHandler>('setEditPin')
        .execute({ partyId, pin: null, currentPin: editPin })
      setEditPin(null)
      await refresh()
    } catch (err) {
      handleError(err)
    }
  }

  const handleAddRsvp = async (input: RsvpInput) => {
    try {
      await container
        .resolve<SubmitRsvpHandler>('submitRsvp')
        .execute({ partyId, ...input, pin: editPin })
      setFormState(null)
      await refresh()
    } catch (err) {
      handleError(err)
      throw err
    }
  }

  const handleUpdateRsvp = async (rsvpId: string, input: RsvpInput) => {
    try {
      await container
        .resolve<UpdateRsvpHandler>('updateRsvp')
        .execute({ partyId, rsvpId, ...input, pin: editPin })
      setFormState(null)
      await refresh()
    } catch (err) {
      handleError(err)
      throw err
    }
  }

  const handleDeleteRsvp = async (rsvpId: string) => {
    try {
      await container
        .resolve<RemoveRsvpHandler>('removeRsvp')
        .execute({ partyId, rsvpId, pin: editPin })
      await refresh()
    } catch (err) {
      handleError(err)
    }
  }

  const handleDeleteParty = async () => {
    try {
      await container.resolve<DeletePartyHandler>('deleteParty').execute(partyId, editPin)
      recentsStore.removeHosted(partyId)
      clearStoredPin(partyId)
      window.location.href = import.meta.env.BASE_URL
    } catch (err) {
      setConfirmDelete(false)
      handleError(err)
    }
  }

  const handleShareGuestLink = () => {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}?party=${partyId}`
    window.open(whatsAppShareUrl(url), '_blank')
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 flex flex-col gap-6">
      <h1 className="font-display text-3xl font-extrabold text-cocoa">
        {t('host.dashboardTitle')}
      </h1>

      <ErrorBanner message={error} />

      {/* Party details */}
      <SectionCard accent="banana">
        <PartyDetailsForm
          key={snapshot.updatedAt}
          initial={snapshot.event}
          onSave={handleSaveDetails}
        />
      </SectionCard>

      {/* Questions */}
      <SectionCard accent="grape">
        <h2 className="font-display text-lg font-bold text-cocoa mb-4">{t('host.questions')}</h2>
        <QuestionBuilder
          questions={snapshot.questions}
          onUpsert={handleUpsertQuestion}
          onRemove={handleRemoveQuestion}
        />
      </SectionCard>

      {/* PIN */}
      <SectionCard accent="sky">
        <h2 className="font-display text-lg font-bold text-cocoa mb-4">{t('host.setPin')}</h2>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-cocoa/50">{hasPin ? t('host.pinSet') : t('host.noPin')}</p>
          <Input
            label={t('host.setPin')}
            type="password"
            inputMode="numeric"
            value={newPin}
            onChange={(e) => {
              setNewPin(e.target.value)
              setPinSaved(false)
            }}
          />
          <div className="flex gap-2 flex-wrap">
            <Button type="button" onClick={handleSetPin} disabled={!isEditPin(newPin)}>
              {t('host.setPin')}
            </Button>
            {hasPin && (
              <Button type="button" variant="ghost" onClick={handleRemovePin}>
                {t('host.removePin')}
              </Button>
            )}
          </div>
          {pinSaved && (
            <span className="text-sm font-semibold text-mint">{t('common.pinSaved')}</span>
          )}
        </div>
      </SectionCard>

      {/* Headcount */}
      <SectionCard accent="mint">
        <HeadcountView
          snapshot={snapshot}
          onAddGuest={() => setFormState({ mode: 'add' })}
          onEditRsvp={(id) => setFormState({ mode: 'edit', rsvpId: id })}
          onDeleteRsvp={handleDeleteRsvp}
        />
      </SectionCard>

      {/* Add / edit RSVP modal */}
      {formState && (
        <Modal
          label={formState.mode === 'edit' ? t('host.editResponse') : t('host.addGuest')}
          onClose={() => setFormState(null)}
        >
          <RsvpForm
            key={formState.mode === 'edit' ? formState.rsvpId : 'add'}
            snapshot={snapshot}
            allowBirthday
            initial={
              formState.mode === 'edit'
                ? snapshot.rsvps.find((r) => r.id === formState.rsvpId)
                : undefined
            }
            submitLabel={formState.mode === 'edit' ? t('host.editResponse') : t('host.addGuest')}
            onSubmit={
              formState.mode === 'edit'
                ? (input) => handleUpdateRsvp(formState.rsvpId, input)
                : handleAddRsvp
            }
          />
        </Modal>
      )}

      {/* Share */}
      <Button type="button" onClick={handleShareGuestLink} className="w-full">
        {t('host.shareGuestLink')}
      </Button>

      {/* Danger zone: erasure (GDPR) */}
      <SectionCard accent="raspberry">
        <h2 className="font-display text-lg font-bold text-cocoa mb-2">{t('host.deleteParty')}</h2>
        <p className="mb-4 text-sm text-cocoa/50">{t('host.deletePartyHelp')}</p>
        <Button type="button" variant="ghost" onClick={() => setConfirmDelete(true)}>
          {t('host.deleteParty')}
        </Button>
      </SectionCard>

      {confirmDelete && (
        <Modal label={t('host.deleteParty')} onClose={() => setConfirmDelete(false)}>
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-bold text-cocoa">{t('host.deleteParty')}</h2>
            <p className="text-sm text-cocoa/70">{t('host.deletePartyConfirm')}</p>
            <div className="flex gap-2 flex-wrap">
              <Button type="button" onClick={handleDeleteParty}>
                {t('common.delete')}
              </Button>
              <Button type="button" variant="ghost" onClick={() => setConfirmDelete(false)}>
                {t('common.cancel')}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
