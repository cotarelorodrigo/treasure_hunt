'use client'

import { Fragment, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  showCloseButton?: boolean
}

export function Modal({ isOpen, onClose, children, className, showCloseButton = true }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <Fragment>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-pirate-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className={cn(
                'relative bg-parchment border-4 border-pirate-black shadow-pixel',
                'max-w-md w-full max-h-[90vh] overflow-auto',
                className
              )}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Corner decorations */}
              <div className="absolute -top-1 -left-1 w-4 h-4 bg-gold border-2 border-pirate-black" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gold border-2 border-pirate-black" />
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gold border-2 border-pirate-black" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold border-2 border-pirate-black" />

              {/* Close button */}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center
                    bg-pirate-red text-white font-pixel text-xs
                    border-2 border-pirate-black shadow-pixel-sm
                    hover:bg-red-600 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  X
                </button>
              )}

              {/* Content */}
              <div className="p-6">{children}</div>
            </div>
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  )
}

export function ModalTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn('font-pixel text-lg text-pirate-black text-pixel-shadow mb-4', className)}>
      {children}
    </h2>
  )
}

export function ModalDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-pirate-black/80 mb-4', className)}>{children}</p>
}

export function ModalActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex gap-3 mt-6', className)}>{children}</div>
}
