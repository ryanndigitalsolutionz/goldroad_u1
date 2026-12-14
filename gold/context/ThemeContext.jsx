
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'goldroad-theme'

function getSystemTheme() {
  if (typeof window === 'undefined') return 'dark'

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getInitialPreference() {
  if (typeof window === 'undefined') return 'system'

  try {
    const savedPreference = window.localStorage.getItem(STORAGE_KEY)

    if (
      savedPreference === 'dark' ||
      savedPreference === 'light' ||
      savedPreference === 'system'
    ) {
      return savedPreference
    }
  } catch {
    return 'system'
  }

  return 'system'
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(getInitialPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  const theme = preference === 'system' ? systemTheme : preference

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const handleSystemChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleSystemChange)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement

    root.dataset.theme = theme
    root.classList.add('theme-changing')

    const timer = window.setTimeout(() => {
      root.classList.remove('theme-changing')
    }, 650)

    return () => {
      window.clearTimeout(timer)
      root.classList.remove('theme-changing')
    }
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preference)
    } catch {
      return
    }
  }, [preference])

  function setTheme(nextTheme) {
    if (
      nextTheme !== 'light' &&
      nextTheme !== 'dark' &&
      nextTheme !== 'system'
    ) {
      return
    }

    setPreference(nextTheme)
  }

  function toggleTheme() {
    setPreference(theme === 'dark' ? 'light' : 'dark')
  }

  const value = useMemo(
    () => ({
      theme,
      preference,
      setTheme,
      toggleTheme,
      isDark: theme === 'dark',
      isLight: theme === 'light',
      isSystem: preference === 'system',
    }),
    [theme, preference]
  )

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }

  return context
}
