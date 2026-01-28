'use client'

import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'wood' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'gold', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = `
      relative inline-flex items-center justify-center
      font-pixel uppercase tracking-wider
      border-4 border-pirate-black
      transition-all duration-100
      shadow-pixel
      active:shadow-pixel-inset active:translate-x-1 active:translate-y-1
      disabled:opacity-50 disabled:cursor-not-allowed
      disabled:active:shadow-pixel disabled:active:translate-x-0 disabled:active:translate-y-0
    `

    const variants = {
      gold: 'bg-gold text-pirate-black hover:bg-gold-light hover:shadow-pixel-gold',
      wood: 'bg-parchment text-pirate-black hover:bg-parchment-light',
      danger: 'bg-pirate-red text-white hover:bg-red-600',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="loading-compass w-4 h-4" />
            <span>Loading...</span>
          </span>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
