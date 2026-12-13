// Demo "backend": everything lives in the browser (localStorage).
// No server, no API keys. Replace the actions below with fetch() for a real API.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { LANGS, pick } from './i18n'
import { SEED_STORIES } from '../data/stories'
import { SEED_IDEAS } from '../data/ideas'
import { SEED_USERS } from '../data/people'

const KEY = 'avloda-demo-v1'

function initial() {
  return {
    lang: 'uz',
    userId: null,
    users: SEED_USERS,
    stories: SEED_STORIES,
    ideas: SEED_IDEAS,
    likes: {},
    saves: {},
    requests: [],
    done: {},
    // Video lessons (current project feature).
    lessonProgress: {},
    lastLessonId: null,
    guideSeen: false,
    // Settings (current project feature) — Simple view is OFF by default.
    textScale: 1,
    animations: true,
    simpleView: false,
    preSimple: null,
  }
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}')
    const base = initial()
    const merged = { ...base, ...saved }
    // Defensive defaults for older demo data.
    if (!LANGS.some((l) => l.code === merged.lang)) merged.lang = 'uz'
    if (typeof merged.textScale !== 'number' || merged.textScale < 0.9 || merged.textScale > 1.4) merged.textScale = 1
    if (typeof merged.animations !== 'boolean') merged.animations = true
    if (typeof merged.simpleView !== 'boolean') merged.simpleView = false
    if (!merged.lessonProgress || typeof merged.lessonProgress !== 'object') merged.lessonProgress = {}
    return merged
  } catch {
    return initial()
  }
}

export async function hash(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  } catch {
    return btoa(unescape(encodeURIComponent(text)))
  }
}

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

// The one text helper used by every page: t(uz, ru, en).
export const useT = () => useStore().t

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)
  const timer = useRef()

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage blocked: keep working in memory */
    }
  }, [state])

  const { lang, textScale, animations, simpleView } = state
  const t = useCallback((uz, ru, en) => pick(lang, uz, ru, en), [lang])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', String(textScale))
  }, [textScale])

  useEffect(() => {
    document.documentElement.dataset.animations = animations ? 'on' : 'off'
  }, [animations])

  useEffect(() => {
    document.documentElement.dataset.simple = simpleView ? 'on' : 'off'
  }, [simpleView])

  const notify = useCallback((text, type = 'ok') => {
    clearTimeout(timer.current)
    setToast({ text, type })
    timer.current = setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  const set = useCallback((fn) => setState((s) => ({ ...s, ...fn(s) })), [])

  const user = state.users.find((u) => u.id === state.userId) || null
  const me = state.userId || 'guest'

  const toggle = useCallback(
    (bucket, key) =>
      set((s) => {
        const mine = s[bucket][me] || []
        return { [bucket]: { ...s[bucket], [me]: mine.includes(key) ? mine.filter((k) => k !== key) : [...mine, key] } }
      }),
    [me, set],
  )

  const has = useCallback((bucket, key) => (state[bucket][me] || []).includes(key), [state, me])

  const clampScale = (n) => Math.min(1.4, Math.max(0.9, Math.round(n * 100) / 100))

  const actions = {
    setLang: (next) => set(() => ({ lang: LANGS.some((l) => l.code === next) ? next : 'uz' })),
    login: (id) => set(() => ({ userId: id })),
    logout: () => set(() => ({ userId: null })),
    register: (u) => set((s) => ({ users: [...s.users, u], userId: u.id })),
    updateUser: (patch) => set((s) => ({ users: s.users.map((u) => (u.id === s.userId ? { ...u, ...patch } : u)) })),
    publish: (kind, item) => set((s) => ({ [kind]: [item, ...s[kind]] })),
    comment: (kind, id, text) =>
      set((s) => ({
        [kind]: s[kind].map((x) =>
          x.id === id
            ? { ...x, comments: [...x.comments, { by: s.userId || 'guest', text, date: new Date().toISOString().slice(0, 10) }] }
            : x,
        ),
      })),
    requestMentor: (r) => set((s) => ({ requests: [r, ...s.requests] })),
    cancelRequest: (id) => set((s) => ({ requests: s.requests.filter((r) => r.id !== id) })),
    toggle,
    has,

    // Settings.
    setTextScale: (next) => set(() => ({ textScale: clampScale(next) })),
    increaseText: () => set((s) => ({ textScale: clampScale(s.textScale + 0.1) })),
    decreaseText: () => set((s) => ({ textScale: clampScale(s.textScale - 0.1) })),
    setAnimations: (next) => set(() => ({ animations: Boolean(next) })),
    setSimpleView: (next) =>
      set((s) => {
        if (next) {
          return {
            simpleView: true,
            preSimple: s.preSimple || { textScale: s.textScale, animations: s.animations },
            textScale: Math.max(1.15, s.textScale),
            animations: false,
          }
        }
        const pre = s.preSimple || { textScale: 1, animations: true }
        return { simpleView: false, textScale: pre.textScale, animations: pre.animations, preSimple: null }
      }),

    // Video lesson progress.
    updateLesson: (id, patch) =>
      set((s) => ({
        lessonProgress: { ...s.lessonProgress, [id]: { ...s.lessonProgress[id], ...patch, updatedAt: Date.now() } },
        lastLessonId: id,
      })),
    setLastLesson: (id) => set(() => ({ lastLessonId: id })),
    markGuideSeen: () => set(() => ({ guideSeen: true })),

    reset: () =>
      set((s) => ({
        ...initial(),
        lang: s.lang,
        textScale: s.textScale,
        animations: s.animations,
        simpleView: s.simpleView,
        preSimple: s.preSimple,
      })),
  }

  return <Ctx.Provider value={{ ...state, user, me, toast, notify, t, ...actions }}>{children}</Ctx.Provider>
}
