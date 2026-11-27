import * as Dialog from '@radix-ui/react-dialog'
import { X } from '../animate-ui/icons/x'
import type { ComponentProps } from 'react'

export const Sheet = Dialog.Root
export const SheetTrigger = Dialog.Trigger
export const SheetClose = Dialog.Close

export function SheetContent({ children, ...props }: ComponentProps<typeof Dialog.Content>) {
  return <Dialog.Portal>
    <Dialog.Overlay className="sheet-overlay" />
    <Dialog.Content className="sheet" {...props}>
      <Dialog.Title className="sheet-title">Menu</Dialog.Title>
      <Dialog.Close className="menu-toggle sheet-close" aria-label="Close navigation"><X size={24} animate speed={2} aria-hidden /></Dialog.Close>
      {children}
    </Dialog.Content>
  </Dialog.Portal>
}
