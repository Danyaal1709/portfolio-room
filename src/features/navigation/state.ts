import { isObjectViewpoint, isPersonalObject, type ObjectViewpoint, type PersonalObjectId } from '../../content/personalObjects'

export type RoomViewpoint = 'overview' | 'tv' | 'desk' | 'seated'
export type Viewpoint = RoomViewpoint | ObjectViewpoint
export type Panel = 'tv' | 'computer' | 'contact' | PersonalObjectId

export interface NavigationState {
  viewpoint: Viewpoint
  destination: Viewpoint
  phase: 'idle' | 'traveling'
  panel: Panel | null
  pendingPanel: Panel | null
  objectReturn?: RoomViewpoint
}

export type NavigationAction =
  | { type: 'GO'; destination: RoomViewpoint; openOnArrival?: Panel }
  | { type: 'INSPECT_OBJECT'; object: ObjectViewpoint }
  | { type: 'ARRIVE'; destination: Viewpoint }
  | { type: 'OPEN_PANEL'; panel: Panel }
  | { type: 'CLOSE_PANEL' }
  | { type: 'ESCAPE' }

export const initialNavigationState: NavigationState = {
  viewpoint: 'overview',
  destination: 'overview',
  phase: 'idle',
  panel: null,
  pendingPanel: null,
}

export function navigationReducer(state: NavigationState, action: NavigationAction): NavigationState {
  switch (action.type) {
    case 'GO':
      if (action.destination === state.viewpoint) {
        return {
          ...state,
          destination: action.destination,
          phase: 'idle',
          panel: action.openOnArrival ?? null,
          pendingPanel: null,
          objectReturn: undefined,
        }
      }
      return {
        ...state,
        destination: action.destination,
        phase: 'traveling',
        panel: null,
        pendingPanel: action.openOnArrival ?? null,
        objectReturn: undefined,
      }
    case 'INSPECT_OBJECT':
      if (state.phase !== 'idle' || state.panel || isObjectViewpoint(state.viewpoint)) return state
      return {
        ...state,
        destination: action.object,
        phase: 'traveling',
        pendingPanel: action.object,
        objectReturn: state.viewpoint,
      }
    case 'ARRIVE':
      if (state.phase !== 'traveling' || action.destination !== state.destination) return state
      return {
        ...state,
        viewpoint: action.destination,
        phase: 'idle',
        panel: state.pendingPanel,
        pendingPanel: null,
      }
    case 'OPEN_PANEL':
      if (state.objectReturn) return state
      return { ...state, panel: action.panel, pendingPanel: state.destination === 'seated' ? state.pendingPanel : null }
    case 'CLOSE_PANEL':
      if (state.objectReturn) {
        return {
          ...state,
          destination: state.objectReturn,
          phase: 'traveling',
          panel: null,
          pendingPanel: null,
          objectReturn: undefined,
        }
      }
      return state.panel === 'contact' && state.destination === 'seated'
        ? { ...state, panel: state.phase === 'idle' ? 'computer' : null }
        : { ...state, panel: null, pendingPanel: null }
    case 'ESCAPE':
      if (state.objectReturn || state.panel === 'contact' || isPersonalObject(state.panel)) return navigationReducer(state, { type: 'CLOSE_PANEL' })
      if (state.destination !== 'overview' || state.viewpoint !== 'overview') {
        return { ...state, destination: 'overview', phase: 'traveling', panel: null, pendingPanel: null }
      }
      if (state.panel) return { ...state, panel: null }
      return state
  }
}
