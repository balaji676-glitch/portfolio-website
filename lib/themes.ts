export type ThemeName = 'lavender' | 'pistachio' | 'ruby'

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

export const themes: Record<ThemeName, ThemePalette> = {
  lavender: {
    label: 'Lavender',
    background: '#0D0822',
    deep: '#4B2E83',
    mid: '#6C44D9',
    accent: '#9671F6',
    accent2: '#BCA6FF',
    light: '#DDD0FF',
    text: '#F5F2FF',
  },
  pistachio: {
    label: 'Pistachio',
    background: '#0C1A0B',
    deep: '#1B3B1A',
    mid: '#2E5D2C',
    accent: '#8FCF6A',
    accent2: '#5B8F43',
    light: '#C7E9A5',
    text: '#F3FBE6',
  },
  ruby: {
    label: 'Ruby',
    background: '#170306',
    deep: '#5B0A14',
    mid: '#8F0417',
    accent: '#FF4757',
    accent2: '#E11D3A',
    light: '#FFA3AE',
    text: '#FFE8EB',
  },
}

export const themeOrder: ThemeName[] = ['lavender', 'pistachio', 'ruby']
export const defaultTheme: ThemeName = 'lavender'
export const THEME_STORAGE_KEY = 'balaji-theme'
