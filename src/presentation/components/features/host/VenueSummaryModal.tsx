import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { PartySnapshot } from '@/domain/entities/Party'
import { Button } from '@/presentation/components/common/Button'
import { Modal } from '@/presentation/components/common/Modal'
import { formatEventStart } from '@/presentation/utils/formatEventStart'
import { formatVenueSummary } from '@/presentation/utils/formatVenueSummary'
import { computeHeadcount } from '@/presentation/utils/headcount'
import { whatsAppShareUrl } from '@/presentation/utils/shareWhatsApp'

interface VenueSummaryModalProps {
  snapshot: PartySnapshot
  onClose: () => void
}

export function VenueSummaryModal({ snapshot, onClose }: VenueSummaryModalProps) {
  const { t, i18n } = useTranslation()
  const [copied, setCopied] = useState(false)

  const hc = computeHeadcount(snapshot)
  const formattedDate = formatEventStart(snapshot.event, i18n.language)
  const text = formatVenueSummary(
    {
      title: snapshot.event.title,
      startsAt: formattedDate,
      venueName: snapshot.event.venueName,
      address: snapshot.event.address,
      requirements: snapshot.event.requirements,
    },
    hc,
    (key, vars) => t(key, vars ?? {}),
  )

  const handleCopy = () => {
    navigator.clipboard?.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    window.open(whatsAppShareUrl(text), '_blank')
  }

  return (
    <Modal label={t('host.shareVenue')} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold text-cocoa">{t('host.shareVenue')}</h2>
        <textarea
          readOnly
          value={text}
          rows={12}
          className="w-full rounded-2xl border-2 border-cocoa/15 bg-cream p-4 text-sm font-mono text-cocoa resize-none focus:outline-none"
        />
        <div className="flex gap-2">
          <Button type="button" onClick={handleCopy}>
            {copied ? t('common.copied') : t('common.copy')}
          </Button>
          <Button type="button" variant="ghost" onClick={handleShare}>
            {t('common.shareWhatsApp')}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
