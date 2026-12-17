'use client'

import { useTheme } from '@/components/theme-provider'
import { themeOrder, themes } from '@/lib/themes'
import { cn } from '@/lib/utils'

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()

  return (
    <div role="radiogroup" aria-label="Color theme" className={cn('flex items-center gap-1.5', className)}>
      {themeOrder.map((name) => {
        const palette = themes[name]
        const active = name === theme
        return (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${palette.label} theme`}
            title={palette.label}
            onClick={() => setTheme(name)}
            className="group flex size-7 items-center justify-center rounded-full"
          >
            <span
              className={cn(
                'block rounded-full transition-all duration-300',
                active ? 'size-3.5 ring-2 ring-offset-2 ring-offset-background' : 'size-2.5 opacity-70 group-hover:opacity-100',
              )}
              style={{ backgroundColor: palette.accent, ['--tw-ring-color' as string]: palette.accent }}
            />
          </button>
        )
      })}
    </div>
  )
}
