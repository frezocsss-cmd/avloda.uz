import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bookmark, Heart, MessageCircle, Search, X } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'

export const initials = (name = '?') => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
export const readTime = (text) => Math.max(1, Math.ceil(text.split(/\s+/).length / 90))
export const fmtDate = (d) => d.split('-').reverse().join('.')

export function Avatar({ name, size = 44 }) {
  return <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full bg-moss font-serif text-ivory" style={{ width: size, height: size, fontSize: size * 0.34 }}>{initials(name)}</span>
}

export function Author({ id, sub }) {
  const { users } = useStore()
  const t = useT()
  const u = users.find((x) => x.id === id)
  if (!u) return <div className="flex items-center gap-3"><Avatar name="M" /><span className="text-sm font-semibold">{t('Mehmon', 'Гость', 'Guest')}</span></div>
  return (
    <Link to={`/profile/${u.id}`} className="flex min-h-[48px] items-center gap-3 hover:underline">
      <Avatar name={u.name} />
      <span className="min-w-0 leading-tight">
        <span className="block text-sm font-semibold">{u.name}</span>
        <span className="block text-xs text-clay">{sub || u.role}{u.demo && ' · demo'}</span>
      </span>
    </Link>
  )
}

export function Actions({ kind, item }) {
  const { has, toggle, notify } = useStore()
  const t = useT()
  const key = `${kind}:${item.id}`
  const liked = has('likes', key)
  const saved = has('saves', key)
  const base = 'inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] border px-3 text-sm font-semibold'
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className={`${base} ${liked ? 'border-ink bg-ink text-ivory' : 'border-taupe'}`} aria-pressed={liked} onClick={() => toggle('likes', key)}>
        <Heart size={17} fill={liked ? 'currentColor' : 'none'} /> {item.likes + (liked ? 1 : 0)} <span className="sr-only">like</span>
      </button>
      <Link className={`${base} border-taupe`} to={`/${kind}/${item.id}`}><MessageCircle size={17} /> {item.comments.length}<span className="sr-only">{t('izoh', 'комментарии', 'comments')}</span></Link>
      <button className={`${base} ${saved ? 'border-moss bg-moss text-ivory' : 'border-taupe'}`} aria-pressed={saved} onClick={() => {
        toggle('saves', key)
        notify(saved ? t('Saqlanganlardan olib tashlandi', 'Удалено из сохранённых', 'Removed from saved') : t('Saqlandi', 'Сохранено', 'Saved'))
      }}>
        <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /> {saved ? t('Saqlangan', 'Сохранено', 'Saved') : t('Saqlash', 'Сохранить', 'Save')}
      </button>
    </div>
  )
}

export function Comments({ kind, item }) {
  const { comment, notify, users } = useStore()
  const t = useT()
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const send = (e) => {
    e.preventDefault()
    if (text.trim().length < 3) return setErr(t('Kamida 3 ta belgi yozing.', 'Напишите минимум 3 символа.', 'Write at least 3 characters.'))
    comment(kind, item.id, text.trim()); setText(''); setErr('')
    notify(t('Izoh qo‘shildi', 'Комментарий добавлен', 'Comment added'))
  }
  return (
    <section className="mt-14 border-t border-taupe pt-8">
      <h2 className="text-2xl">{t('Savol va izohlar', 'Вопросы и комментарии', 'Questions & comments')} ({item.comments.length})</h2>
      {item.comments.length === 0 && <p className="mt-3 text-clay">{t('Hali izoh yo‘q. Birinchi savolni bering.', 'Комментариев пока нет. Задайте первый вопрос.', 'No comments yet. Ask the first question.')}</p>}
      <ul className="mt-5 space-y-4">
        {item.comments.map((c, n) => (
          <li key={n} className="card p-4">
            <p className="text-sm font-semibold">{users.find((u) => u.id === c.by)?.name || t('Mehmon', 'Гость', 'Guest')} <span className="font-normal text-clay">· {fmtDate(c.date)}</span></p>
            <p className="mt-1 whitespace-pre-wrap break-words">{c.text}</p>
          </li>
        ))}
      </ul>
      <form onSubmit={send} className="mt-6">
        <label className="label" htmlFor="comment">{t('Izoh yoki savolingiz', 'Ваш комментарий или вопрос', 'Your comment or question')}</label>
        <textarea id="comment" className="field" rows="3" value={text} onChange={(e) => setText(e.target.value)} />
        {err && <p role="alert" className="mt-1 text-sm font-semibold text-red-800">⚠ {err}</p>}
        <button className="btn-dark mt-3">{t('Yuborish', 'Отправить', 'Send')}</button>
      </form>
    </section>
  )
}

export function Filters({ cats, value, onChange, query, onQuery }) {
  const t = useT()
  const { lang } = useStore()
  return (
    <div className="mb-10 space-y-4">
      <label className="relative block max-w-xl">
        <span className="sr-only">{t('Qidirish', 'Поиск', 'Search')}</span>
        <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-clay" />
        <input className="field !pl-12" type="search" placeholder={t('Qidirish…', 'Поиск…', 'Search…')} value={query} onChange={(e) => onQuery(e.target.value)} />
      </label>
      <div className="flex flex-wrap gap-2">
        {[{ id: 'all', uz: 'Hammasi', ru: 'Все', en: 'All' }, ...cats].map((c) => (
          <button key={c.id} className={value === c.id ? 'chip-on' : 'chip'} aria-pressed={value === c.id} onClick={() => onChange(c.id)}>{value === c.id && '✓ '}{c[lang]}</button>
        ))}
      </div>
    </div>
  )
}

export function Empty({ title, text, to, action }) {
  return (
    <div className="card px-6 py-14 text-center">
      <h3 className="text-2xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-clay">{text}</p>
      {to && <Link to={to} className="btn-line mt-6">{action}</Link>}
    </div>
  )
}

export function Page({ title, lead, action, children }) {
  return (
    <div className="wrap fade py-12 sm:py-16">
      <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-taupe pb-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          {lead && <p className="mt-4 text-lg text-clay">{lead}</p>}
        </div>
        {action}
      </header>
      {children}
    </div>
  )
}

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/70 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="card max-h-full w-full max-w-lg overflow-y-auto p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-2xl">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center"><X /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function NeedLogin() {
  const t = useT()
  const { login, notify } = useStore()
  const nav = useNavigate()
  return (
    <div className="card mx-auto max-w-xl p-8 text-center">
      <h2 className="text-2xl">{t('Davom etish uchun kiring', 'Войдите, чтобы продолжить', 'Sign in to continue')}</h2>
      <p className="mt-2 text-clay">{t('Demo hisob bilan bir bosishda sinab ko‘rishingiz mumkin.', 'Можно попробовать демо-аккаунт одним нажатием.', 'You can try the demo account in one click.')}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button className="btn-dark" onClick={() => { login('demo'); notify(t('Demo hisobga kirdingiz', 'Вы вошли в демо-аккаунт', 'Signed in to the demo account')) }}>{t('Demo hisob bilan kirish', 'Войти в демо', 'Use demo account')}</button>
        <button className="btn-line" onClick={() => nav('/register')}>{t('Ro‘yxatdan o‘tish', 'Регистрация', 'Register')}</button>
      </div>
    </div>
  )
}
