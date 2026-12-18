import { createContext, useCallback, useContext, useRef, useState } from 'react'

const ToastCtx = createContext(() => {})

export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const timer = useRef()

  const toast = useCallback((text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2200)
  }, [])

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className={`toast ${message ? 'on' : ''}`} role="status">
        {message}
      </div>
    </ToastCtx.Provider>
  )
}

export default ToastProvider