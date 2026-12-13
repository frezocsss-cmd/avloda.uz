// Demo "backend": all data lives in the browser (localStorage).
// To move to a real API, replace the actions below with fetch() calls.
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { SEED_STORIES } from '../data/stories'
import { SEED_IDEAS } from '../data/ideas'
import { SEED_USERS } from '../data/people'

const KEY = 'avloda-demo-v1'
const initial = () => ({
  lang: 'uz', userId: null, users: SEED_USERS, stories: SEED_STORIES, ideas: SEED_IDEAS,
  likes: {}, saves: {}, requests: [], done: {},
})

function load() {
  try { return { ...initial(), ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return initial() }
}

export async function hash(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  } catch { return btoa(unescape(encodeURIComponent(text))) }
}

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)
export const useT = () => {
  const { lang } = useStore()
  return (uz, ru, en) => ({ uz, ru, en })[lang]
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)
  const timer = useRef()

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage blocked: keep in memory */ }
    document.documentElement.lang = state.lang
  }, [state])

  const notify = (text, type = 'ok') => {
    clearTimeout(timer.current)
    setToast({ text, type })
    timer.current = setTimeout(() => setToast(null), 4000)
  }
  const set = (fn) => setState((s) => ({ ...s, ...fn(s) }))
  const user = state.users.find((u) => u.id === state.userId) || null
  const me = state.userId || 'guest'

  const toggle = (bucket, key) => set((s) => {
    const mine = s[bucket][me] || []
    return { [bucket]: { ...s[bucket], [me]: mine.includes(key) ? mine.filter((k) => k !== key) : [...mine, key] } }
  })
  const has = (bucket, key) => (state[bucket][me] || []).includes(key)

  const actions = {
    setLang: (lang) => set(() => ({ lang })),
    login: (id) => set(() => ({ userId: id })),
    logout: () => set(() => ({ userId: null })),
    register: (u) => set((s) => ({ users: [...s.users, u], userId: u.id })),
    updateUser: (patch) => set((s) => ({ users: s.users.map((u) => (u.id === s.userId ? { ...u, ...patch } : u)) })),
    publish: (kind, item) => set((s) => ({ [kind]: [item, ...s[kind]] })),
    comment: (kind, id, text) => set((s) => ({
      [kind]: s[kind].map((x) => (x.id === id ? { ...x, comments: [...x.comments, { by: s.userId || 'guest', text, date: new Date().toISOString().slice(0, 10) }] } : x)),
    })),
    requestMentor: (r) => set((s) => ({ requests: [r, ...s.requests] })),
    cancelRequest: (id) => set((s) => ({ requests: s.requests.filter((r) => r.id !== id) })),
    toggle, has,
    reset: () => set((s) => ({ ...initial(), lang: s.lang })),
  }
  return <Ctx.Provider value={{ ...state, user, me, toast, notify, ...actions }}>{children}</Ctx.Provider>
}
