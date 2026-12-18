export type ThemePalette = {
  label: string
  background: string
  deep: string
  mid: string
  accent: string
  accent2: string
  light: string
  text: string
}

export const heroPalette: ThemePalette = {
  label: 'Lavender',
  background: '#0D0822',
  deep: '#4B2E83',
  mid: '#6C44D9',
  accent: '#9671F6',
  accent2: '#BCA6FF',
  light: '#DDD0FF',
  text: '#F5F2FF',
}

export type AccentName = 'lavender' | 'ruby' | 'pistachio' | 'amber' | 'cyan'
