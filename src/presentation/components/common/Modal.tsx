import { type ReactNode, useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

/** Open for as long as it is mounted. */
export function Modal({
  label,
  onClose,
  children,
}: {
  label: string
  onClose: () => void
  children: ReactNode
}) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDialogElement>(null)

  // The browser gives the focus back only if the dialog closes before leaving the page.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape does the same from the keyboard
    <dialog
      ref={ref}
      aria-label={label}
      className="fixed inset-0 h-full max-h-none w-full max-w-none items-center justify-center bg-cocoa/40 p-4 text-inherit backdrop-blur-sm backdrop:bg-transparent open:flex"
      onClose={(e) => {
        // StrictMode closes and reopens it on mount, and the event arrives after that.
        if (!e.currentTarget.open) onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-md flex-col overflow-y-auto rounded-3xl bg-white p-6 shadow-[0_12px_32px_-14px_rgba(180,90,60,0.30)]">
        <div className="sticky -top-6 -mx-6 -mt-6 flex justify-end bg-white/95 px-6 pb-1 pt-4 backdrop-blur-sm">
          <button
            type="button"
            aria-label={t('common.close')}
            className="text-cocoa/40 hover:text-cocoa/70 text-2xl leading-none transition-colors duration-150"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
