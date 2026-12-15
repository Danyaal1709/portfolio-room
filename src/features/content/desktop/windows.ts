export const desktopApps = [
  { id: 'projects', label: 'Projecten', icon: 'M3 19V5h7l3 3h8v11H3Z' },
  { id: 'skills', label: 'Skills', icon: 'm8 6-5 6 5 6m8-12 5 6-5 6m-2-14-4 16' },
  { id: 'experience', label: 'Ervaring', icon: 'M3 8h18v12H3zm5 0V4h8v4M3 13h18m-11 0v2h4v-2' },
  { id: 'education', label: 'Opleiding', icon: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v7' },
  { id: 'terminal', label: 'Terminal', icon: 'M3 5h18v14H3zm4 4 3 3-3 3m6 0h4' },
  { id: 'contact', label: 'Contact', icon: 'M3 5h18v14H3zm0 1 9 7 9-7' },
  { id: 'cv', label: 'CV', icon: 'M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6' },
] as const

export type AppId = typeof desktopApps[number]['id']
type Action = { type: 'activate'; id: AppId } | { type: 'close' }

// The last item is active. Earlier items stay open in most recently used order.
export function desktopWindows(open: readonly AppId[], action: Action): readonly AppId[] {
  if (action.type === 'close') return open.slice(0, -1)
  if (open.at(-1) === action.id) return open
  return [...open.filter((id) => id !== action.id), action.id]
}
