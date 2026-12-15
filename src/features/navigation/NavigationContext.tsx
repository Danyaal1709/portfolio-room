import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { initialNavigationState, navigationReducer, type NavigationAction, type NavigationState } from './state'

interface NavigationValue {
  state: NavigationState
  dispatch: Dispatch<NavigationAction>
}

const NavigationContext = createContext<NavigationValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(navigationReducer, initialNavigationState)
  const value = useMemo(() => ({ state, dispatch }), [state])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatch({ type: 'ESCAPE' })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

// Hooks intentionally share the provider module to keep the public state contract together.
// eslint-disable-next-line react-refresh/only-export-components
export function useNavigation() {
  const value = useContext(NavigationContext)
  if (!value) throw new Error('useNavigation must be used inside NavigationProvider')
  return value
}
