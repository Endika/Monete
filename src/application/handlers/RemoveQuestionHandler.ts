import {
  type RemoveQuestionInput,
  RemoveQuestionSchema,
} from '@/application/dtos/RemoveQuestionDTO'
import { withOptimisticRetry } from '@/application/support/withOptimisticRetry'
import { Party } from '@/domain/entities/Party'
import type { IPartyRepository } from '@/domain/repositories/IPartyRepository'

export class RemoveQuestionHandler {
  constructor(private readonly repo: IPartyRepository) {}
  async execute(input: RemoveQuestionInput): Promise<void> {
    const p = RemoveQuestionSchema.parse(input)
    await withOptimisticRetry(
      this.repo,
      p.partyId,
      (row) => Party.restore(row.snapshot).removeQuestion(p.questionId).toSnapshot(),
      p.pin,
    )
  }
}
