import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Menu, X } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'
import Logo from './Logo.jsx'
import Settings from './Settings.jsx'
import { Avatar } from './ui.jsx'

export function useNav() {
  const t = useT()
  return [
    ['/', t('Bosh sahifa', 'Главная', 'Home')],
    ['/stories', t('Hikoyalar', 'Истории', 'Stories')],
    ['/ideas', t('G‘oyalar', 'Идеи', 'Ideas')],
    ['/mentors', t('Ustozlar', 'Наставники', 'Mentors')],
    ['/tech', t('Texnologiya', 'Технологии', 'Tech')],
    ['/ai', 'AI'],
    ['/lessons', t('Video darsliklar', 'Видеоуроки', 'Video lessons')],
    ['/about', t('Biz haqimizda', 'О нас', 'About')],
  ]
}

function BottomNav() {
  const t = useT()
  const items = [
    ['/', t('Bosh sahifa', 'Главная', 'Home')],
    ['/stories', t('Hikoyalar', 'Истории', 'Stories')],
    ['/lessons', t('Darslar', 'Уроки', 'Lessons')],
    ['/dashboard', t('Kabinet', 'Кабинет', 'Dashboard')],
  ]
  return (
    <nav
      aria-label={t('Menyu', 'Меню', 'Menu')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-taupe bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map(([to, label]) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex min-h-[60px] flex-col items-center justify-center px-1 text-center text-[0.8rem] font-semibold leading-tight ${
                  isActive ? 'bg-ink text-ivory' : 'text-ink'
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Layout({ children }) {
  const { user, logout, toast, notify } = useStore()
  const t = useT()
  const nav = useNav()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const account = user ? (
    <>
      <Link to="/dashboard" className="flex min-h-[44px] items-center gap-2 text-sm font-semibold">
        <Avatar name={user.name} size={36} /> {t('Kabinet', 'Кабинет', 'Dashboard')}
      </Link>
      <button className="min-h-[44px] text-sm font-semibold underline" onClick={() => { logout(); notify(t('Hisobdan chiqdingiz', 'Вы вышли', 'Signed out')) }}>
        {t('Chiqish', 'Выйти', 'Log out')}
      </button>
    </>
  ) : (
    <>
      <Link to="/login" className="inline-flex min-h-[44px] items-center text-sm font-semibold">{t('Kirish', 'Войти', 'Login')}</Link>
      <Link to="/register" className="btn-dark !min-h-[44px] !px-4">{t('Qo‘shilish', 'Присоединиться', 'Join AVLODA')}</Link>
    </>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-taupe/70 bg-ivory">
        <div className="wrap !max-w-7xl flex min-h-[72px] items-center justify-between gap-4">
          <Link to="/" aria-label="AVLODA" className="flex min-h-[48px] items-center"><Logo /></Link>

          <nav aria-label={t('Menyu', 'Меню', 'Menu')} className="hidden items-center gap-4 xl:flex">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `border-b-2 py-2 text-sm font-semibold ${isActive ? 'border-ink' : 'border-transparent text-clay hover:text-ink'}`}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <details className="relative">
              <summary className="btn-line !min-h-[44px] !px-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                {t('Sozlamalar', 'Настройки', 'Settings')}
              </summary>
              <div className="card absolute right-0 top-[calc(100%+0.5rem)] z-50 shadow-xl">
                <Settings />
              </div>
            </details>
            {account}
          </div>

          <button className="grid h-12 w-12 place-items-center xl:hidden" aria-expanded={open} aria-label={t('Menyu', 'Меню', 'Menu')} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-taupe xl:hidden">
            <div className="wrap flex flex-col py-4">
              {nav.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `flex min-h-[52px] items-center border-b border-taupe/50 text-lg ${isActive ? 'font-bold' : ''}`}>
                  {label}
                </NavLink>
              ))}
              <div className="mt-4">
                <p className="mb-2 kicker">{t('Sozlamalar', 'Настройки', 'Settings')}</p>
                <Settings compact />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4" onClick={(e) => e.target.closest('a') && setOpen(false)}>{account}</div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      <footer className="dark-zone mt-auto bg-ink text-ivory">
        <div className="wrap grid gap-10 py-14 pb-24 md:grid-cols-4 md:pb-14">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 font-serif text-xl italic">{t('The past inspires the future.', 'Прошлое вдохновляет будущее.', 'The past inspires the future.')}</p>
            <p className="mt-3 max-w-sm text-sm text-taupe">
              {t('Demo versiya. Barcha odamlar, hikoyalar va g‘oyalar namunaviy. Ma’lumot faqat shu brauzerda saqlanadi.', 'Демо-версия. Все люди, истории и идеи вымышленные. Данные хранятся только в этом браузере.', 'Demo version. All people, stories and ideas are sample content. Data stays in this browser.')}
            </p>
          </div>
          <div className="flex flex-col items-start">
            {nav.slice(1).map(([to, label]) => <Link key={to} to={to} className="py-1.5 hover:underline">{label}</Link>)}
            <Link to="/modules" className="py-1.5 hover:underline">{t('Yo‘nalishlar', 'Направления', 'Learning paths')}</Link>
          </div>
          <div className="flex flex-col items-start">
            {['Telegram', 'Instagram', 'LinkedIn'].map((s) => (
              <button key={s} className="py-1.5 hover:underline" onClick={() => notify(`${s}: ${t('sahifa hali ochilmagan', 'страница пока не создана', 'page not created yet')}`, 'info')}>{s}</button>
            ))}
            <p className="py-1.5 text-taupe">Email: [{t('qo‘shiladi', 'будет добавлен', 'to be added')}]</p>
            <Link to="/privacy" className="py-1.5 hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="py-1.5 hover:underline">Terms of Service</Link>
          </div>
        </div>
      </footer>

      <BottomNav />

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 md:bottom-5">
        {toast && (
          <div className="dark-zone fade flex items-center gap-3 rounded-[3px] bg-ink px-5 py-3.5 font-semibold text-ivory shadow-xl">
            {toast.type === 'ok' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />} {toast.text}
          </div>
        )}
      </div>
    </div>
  )
}
