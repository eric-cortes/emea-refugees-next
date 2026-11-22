'use client'

import { useRef, type ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { RxCross2 } from 'react-icons/rx'
import { cn } from '@/lib/cn'
import IconButton from './IconButton'

export interface DrawerProps extends Omit<Dialog.Popup.Props, 'title' | 'children'> {
  open: boolean
  title: string
  closeLabel: string
  onClose: () => void
  onBeforeClose?: () => void
  children: ReactNode
}

export default function Drawer({
  open,
  title,
  closeLabel,
  onClose,
  onBeforeClose,
  children,
  className,
  ...props
}: DrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  return (
    <Dialog.Root
      open={open}
      onOpenChange={next => {
        if (!next) {
          onBeforeClose?.()
          onClose()
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-61 bg-black/60 motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup
          initialFocus={closeRef}
          {...props}
          className={state =>
            cn(
              'fixed top-4 bottom-4 left-4 right-4 z-62 overflow-y-auto rounded-2xl bg-surface-raised p-6 text-ink md:right-auto md:w-2/5 motion-safe:transition-transform motion-safe:duration-350 motion-safe:data-starting-style:-translate-x-full motion-safe:data-ending-style:-translate-x-full',
              typeof className === 'function' ? className(state) : className
            )
          }
        >
          <div className="mb-6 flex items-center justify-between">
            <Dialog.Title className="text-2xl font-semibold">{title}</Dialog.Title>
            <Dialog.Close
              render={<IconButton ref={closeRef} variant="ghost" aria-label={closeLabel} />}
            >
              <RxCross2 size={24} aria-hidden />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
