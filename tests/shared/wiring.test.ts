import { describe, expect, it } from 'vitest'
import { CreatePartyHandler } from '@/application/handlers/CreatePartyHandler'
import { DeletePartyHandler } from '@/application/handlers/DeletePartyHandler'
import { EditPartyDetailsHandler } from '@/application/handlers/EditPartyDetailsHandler'
import { RefreshPartyHandler } from '@/application/handlers/RefreshPartyHandler'
import { RemoveQuestionHandler } from '@/application/handlers/RemoveQuestionHandler'
import { RemoveRsvpHandler } from '@/application/handlers/RemoveRsvpHandler'
import { SetEditPinHandler } from '@/application/handlers/SetEditPinHandler'
import { SubmitRsvpHandler } from '@/application/handlers/SubmitRsvpHandler'
import { UpdateRsvpHandler } from '@/application/handlers/UpdateRsvpHandler'
import { UpsertQuestionHandler } from '@/application/handlers/UpsertQuestionHandler'
import { VerifyPinHandler } from '@/application/handlers/VerifyPinHandler'
import { buildContainer } from '@/shared/di/wiring'

describe('wiring', () => {
  it.each([
    ['createParty', CreatePartyHandler],
    ['editPartyDetails', EditPartyDetailsHandler],
    ['upsertQuestion', UpsertQuestionHandler],
    ['removeQuestion', RemoveQuestionHandler],
    ['setEditPin', SetEditPinHandler],
    ['verifyPin', VerifyPinHandler],
    ['deleteParty', DeletePartyHandler],
    ['submitRsvp', SubmitRsvpHandler],
    ['updateRsvp', UpdateRsvpHandler],
    ['removeRsvp', RemoveRsvpHandler],
    ['refreshParty', RefreshPartyHandler],
  ])('resolves %s backed by the in-memory repo in test mode', (key, handler) => {
    const c = buildContainer({ inMemory: true })
    expect(c.resolve(key)).toBeInstanceOf(handler)
  })
})
