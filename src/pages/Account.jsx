import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { hash, useStore, useT } from '../lib/store.jsx'
import { IDEA_CATS, STORY_CATS, TOPICS } from '../data/categories'
import { MENTORS } from '../data/people'
import { Avatar, Empty, NeedLogin, Page } from '../components/ui.jsx'
import { IdeaCard, StoryCard } from '../components/Cards.jsx'

const Err = ({ children }) => children ? <p role="alert" className="mt-1.5 text-sm font-semibold text-red-800">⚠ {children}</p> : null
function Field({ id, label, error, area, ...props }) {
  const Tag = area ? 'textarea' : 'input'
  return <div><label className="label" htmlFor={id}>{label}</label><Tag id={id} className="field" aria-invalid={!!error} {...props} /><Err>{error}</Err></div>
}
function Topics({ legend, value, onChange }) {
  const { lang } = useStore()
  return (
    <fieldset><legend className="label">{legend}</legend>
      <div className="flex flex-wrap gap-2">{TOPICS.map((x) => {
        const on = value.includes(x.id)
        return <button type="button" key={x.id} aria-pressed={on} className={on ? 'chip-on' : 'chip'} onClick={() => onChange(on ? value.filter((v) => v !== x.id) : [...value, x.id])}>{on && '✓ '}{x[lang]}</button>
      })}</div>
    </fieldset>
  )
}

export function Login() {
  const { users, login, notify } = useStore()
  const t = useT()
  const nav = useNavigate()
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const enter = (id) => { login(id); notify(t('Xush kelibsiz!', 'Добро пожаловать!', 'Welcome!')); nav('/dashboard') }
  const submit = async (e) => {
    e.preventDefault()
    const u = users.find((x) => x.email === f.email.trim().toLowerCase())
    const ok = u && (u.demoAccount ? f.password === 'demo1234' : u.password === await hash(f.password))
    if (!ok) return setErr(t('Email yoki parol noto‘g‘ri.', 'Неверный email или пароль.', 'Wrong email or password.'))
    enter(u.id)
  }
  return (
    <div className="wrap py-14"><div className="mx-auto max-w-md">
      <h1 className="text-4xl">{t('Kirish', 'Вход', 'Login')}</h1>
      <div className="card mt-6 p-5">
        <p className="font-semibold">{t('Demo hisob', 'Демо-аккаунт', 'Demo account')}</p>
        <p className="text-sm text-clay">demo@avloda.demo · demo1234</p>
        <button className="btn-dark mt-3 w-full" onClick={() => enter('demo')}>{t('Demo hisob bilan kirish', 'Войти в демо', 'Use demo account')}</button>
      </div>
      <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
        <Field id="email" type="email" label="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <Field id="password" type="password" label={t('Parol', 'Пароль', 'Password')} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} error={err} />
        <button className="btn-line w-full">{t('Kirish', 'Войти', 'Login')}</button>
      </form>
      <p className="mt-6">{t('Hisobingiz yo‘qmi?', 'Нет аккаунта?', 'No account?')} <Link className="link" to="/register">{t('Ro‘yxatdan o‘tish', 'Регистрация', 'Register')}</Link></p>
    </div></div>
  )
}

export function Register() {
  const { users, register, setLang, lang, notify } = useStore()
  const t = useT()
  const nav = useNavigate()
  const [f, setF] = useState({ name: '', email: '', password: '', experience: '', learn: [], teach: [] })
  const [err, setErr] = useState({})
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const email = f.email.trim().toLowerCase()
    const x = {}
    if (f.name.trim().length < 2) x.name = t('Ismingizni yozing.', 'Введите имя.', 'Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) x.email = t('Email shunday ko‘rinadi: ism@misol.uz', 'Пример: name@example.uz', 'Format: name@example.uz')
    else if (users.some((u) => u.email === email)) x.email = t('Bu email ro‘yxatdan o‘tgan.', 'Этот email уже занят.', 'This email is already registered.')
    if (f.password.length < 6) x.password = t('Parol kamida 6 ta belgi.', 'Минимум 6 символов.', 'At least 6 characters.')
    setErr(x)
    if (Object.keys(x).length) return notify(t('Belgilangan maydonlarni tekshiring', 'Проверьте отмеченные поля', 'Check the marked fields'), 'error')
    register({ id: 'u' + Date.now().toString(36), name: f.name.trim(), email, password: await hash(f.password), role: f.experience.trim() || 'A’zo', experience: f.experience.trim(), bio: '', learn: f.learn, teach: f.teach })
    notify(t('Hisob yaratildi. Xush kelibsiz!', 'Аккаунт создан!', 'Account created!'))
    nav('/dashboard')
  }
  return (
    <div className="wrap py-14"><div className="mx-auto max-w-xl">
      <h1 className="text-4xl">{t('AVLODA’ga qo‘shiling', 'Присоединиться к AVLODA', 'Join AVLODA')}</h1>
      <p className="mt-3 text-clay">{t('Demo: haqiqiy parolingizni ishlatmang. Ma’lumot faqat shu brauzerda qoladi.', 'Демо: не используйте настоящий пароль. Данные остаются в браузере.', 'Demo: don’t use a real password. Data stays in this browser.')}</p>
      <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
        <Field id="name" label={t('Ism', 'Имя', 'Name')} value={f.name} onChange={up('name')} error={err.name} />
        <Field id="email" type="email" label="Email" value={f.email} onChange={up('email')} error={err.email} />
        <Field id="password" type="password" label={t('Parol', 'Пароль', 'Password')} value={f.password} onChange={up('password')} error={err.password} />
        <div><label className="label" htmlFor="lang">{t('Afzal til', 'Предпочитаемый язык', 'Preferred language')}</label>
          <select id="lang" className="field" value={lang} onChange={(e) => setLang(e.target.value)}><option value="uz">O‘zbekcha</option><option value="ru">Русский</option><option value="en">English</option></select></div>
        <Field id="exp" label={t('Tajriba sohalaringiz (ixtiyoriy)', 'Сферы опыта (необязательно)', 'Areas of experience (optional)')} value={f.experience} onChange={up('experience')} />
        <Topics legend={t('Nimani o‘rganmoqchisiz?', 'Чему хотите научиться?', 'What do you want to learn?')} value={f.learn} onChange={(learn) => setF({ ...f, learn })} />
        <Topics legend={t('Nimani o‘rgata olasiz?', 'Чему можете научить?', 'What can you teach?')} value={f.teach} onChange={(teach) => setF({ ...f, teach })} />
        <button className="btn-dark w-full">{t('Hisob yaratish', 'Создать аккаунт', 'Create account')}</button>
      </form>
    </div></div>
  )
}

export function Profile() {
  const { id } = useParams()
  const { users, user, stories, ideas, lang, updateUser, notify } = useStore()
  const t = useT()
  const [edit, setEdit] = useState(null)
  const p = users.find((u) => u.id === id)
  if (!p) return <div className="wrap py-20"><Empty title={t('Profil topilmadi', 'Профиль не найден', 'Profile not found')} text="" to="/" action={t('Bosh sahifa', 'На главную', 'Home')} /></div>
  const names = (ids) => TOPICS.filter((x) => ids.includes(x.id)).map((x) => x[lang]).join(', ') || '—'
  const save = (e) => {
    e.preventDefault()
    if (edit.name.trim().length < 2) return notify(t('Ism juda qisqa', 'Имя слишком короткое', 'Name is too short'), 'error')
    updateUser({ name: edit.name.trim(), role: edit.role.trim(), bio: edit.bio.trim(), learn: edit.learn, teach: edit.teach })
    setEdit(null); notify(t('Profil saqlandi', 'Профиль сохранён', 'Profile saved'))
  }
  const mine = stories.filter((s) => s.author === p.id)
  const myIdeas = ideas.filter((s) => s.author === p.id)
  return (
    <div className="wrap fade py-12">
      <div className="flex flex-wrap items-center gap-6 border-b border-taupe pb-8">
        <Avatar name={p.name} size={96} />
        <div className="min-w-0 flex-1"><h1 className="break-words text-4xl">{p.name}</h1><p className="mt-1 text-clay">{p.role}{p.demo && ' · demo profil'}</p></div>
        {user?.id === p.id && !edit && <button className="btn-line" onClick={() => setEdit({ ...p })}>{t('Profilni tahrirlash', 'Редактировать', 'Edit profile')}</button>}
      </div>
      {edit ? (
        <form onSubmit={save} className="mt-8 max-w-xl space-y-5">
          <Field id="n" label={t('Ism', 'Имя', 'Name')} value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
          <Field id="r" label={t('Kasb yoki faoliyat', 'Род занятий', 'Role')} value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })} />
          <Field id="b" area rows="4" label={t('O‘zingiz haqingizda', 'О себе', 'Bio')} value={edit.bio} onChange={(e) => setEdit({ ...edit, bio: e.target.value })} />
          <Topics legend={t('O‘rgata olaman', 'Могу научить', 'I can teach')} value={edit.teach} onChange={(teach) => setEdit({ ...edit, teach })} />
          <Topics legend={t('O‘rganmoqchiman', 'Хочу научиться', 'I want to learn')} value={edit.learn} onChange={(learn) => setEdit({ ...edit, learn })} />
          <div className="flex gap-3"><button className="btn-dark">{t('Saqlash', 'Сохранить', 'Save')}</button><button type="button" className="btn-line" onClick={() => setEdit(null)}>{t('Bekor qilish', 'Отмена', 'Cancel')}</button></div>
        </form>
      ) : (
        <>
          <p className="mt-6 max-w-2xl break-words text-lg">{p.bio}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="card p-5"><dt className="kicker">{t('O‘rgata oladi', 'Может научить', 'Can teach')}</dt><dd>{names(p.teach)}</dd></div>
            <div className="card p-5"><dt className="kicker">{t('O‘rganmoqchi', 'Хочет научиться', 'Wants to learn')}</dt><dd>{names(p.learn)}</dd></div>
          </dl>
        </>
      )}
      {mine.length > 0 && <><h2 className="mb-6 mt-14 text-2xl">{t('Hikoyalar', 'Истории', 'Stories')}</h2><div className="grid gap-8 md:grid-cols-3">{mine.map((s) => <StoryCard key={s.id} story={s} />)}</div></>}
      {myIdeas.length > 0 && <><h2 className="mb-6 mt-14 text-2xl">{t('G‘oyalar', 'Идеи', 'Ideas')}</h2><div className="grid gap-5 md:grid-cols-3">{myIdeas.map((s) => <IdeaCard key={s.id} idea={s} />)}</div></>}
    </div>
  )
}

export function Dashboard() {
  const { user, stories, ideas, saves, me, requests, cancelRequest, reset, notify, done } = useStore()
  const t = useT()
  const [tab, setTab] = useState('stories')
  const [sure, setSure] = useState(false)
  if (!user) return <div className="wrap py-16"><NeedLogin /></div>
  const saved = saves[me] || []
  const myStories = stories.filter((s) => s.author === me)
  const myIdeas = ideas.filter((s) => s.author === me)
  const sStories = stories.filter((s) => saved.includes(`stories:${s.id}`))
  const sIdeas = ideas.filter((s) => saved.includes(`ideas:${s.id}`))
  const reqs = requests.filter((r) => r.userId === me)
  const tabs = [
    ['stories', t('Hikoyalarim', 'Мои истории', 'My stories'), myStories.length],
    ['ideas', t('G‘oyalarim', 'Мои идеи', 'My ideas'), myIdeas.length],
    ['saved', t('Saqlanganlar', 'Сохранённое', 'Saved'), sStories.length + sIdeas.length],
    ['requests', t('So‘rovlarim', 'Мои запросы', 'Requests'), reqs.length],
  ]
  const none = (to, action) => <Empty title={t('Hozircha bo‘sh', 'Пока пусто', 'Nothing here yet')} text={t('Birinchi qadamni qo‘ying.', 'Сделайте первый шаг.', 'Take the first step.')} to={to} action={action} />
  return (
    <Page title={`${t('Salom', 'Здравствуйте', 'Hello')}, ${user.name.split(' ')[0]}`} lead={`${t('Tugatilgan darslar', 'Пройдено уроков', 'Lessons completed')}: ${(done[me] || []).length}`}
      action={<div className="flex flex-wrap gap-3"><Link className="btn-dark" to="/create">{t('Yangi yozuv', 'Создать', 'Create')}</Link><Link className="btn-line" to={`/profile/${me}`}>{t('Profilim', 'Мой профиль', 'My profile')}</Link></div>}>
      <div className="mb-8 flex flex-wrap gap-2">{tabs.map(([id, label, n]) => <button key={id} aria-pressed={tab === id} className={tab === id ? 'chip-on' : 'chip'} onClick={() => setTab(id)}>{label} ({n})</button>)}</div>
      {tab === 'stories' && (myStories.length ? <div className="grid gap-8 md:grid-cols-3">{myStories.map((s) => <StoryCard key={s.id} story={s} />)}</div> : none('/create', t('Hikoya yozish', 'Написать', 'Write a story')))}
      {tab === 'ideas' && (myIdeas.length ? <div className="grid gap-5 md:grid-cols-3">{myIdeas.map((s) => <IdeaCard key={s.id} idea={s} />)}</div> : none('/create?type=ideas', t('G‘oya yozish', 'Добавить идею', 'Add an idea')))}
      {tab === 'saved' && (sStories.length + sIdeas.length ? <div className="grid gap-8 md:grid-cols-3">{sStories.map((s) => <StoryCard key={s.id} story={s} />)}{sIdeas.map((s) => <IdeaCard key={s.id} idea={s} />)}</div> : none('/stories', t('Hikoyalarni ko‘rish', 'К историям', 'Browse stories')))}
      {tab === 'requests' && (reqs.length ? <ul className="space-y-3">{reqs.map((r) => (
        <li key={r.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="min-w-0"><p className="font-semibold">{MENTORS.find((m) => m.id === r.mentorId)?.name} · {r.topic}</p><p className="break-words text-clay">{r.msg}</p><p className="text-sm">{t('Holat: demo, yuborilmagan', 'Статус: демо, не отправлен', 'Status: demo, not sent')}</p></div>
          <button className="btn-line" onClick={() => { cancelRequest(r.id); notify(t('So‘rov o‘chirildi', 'Запрос удалён', 'Request removed')) }}>{t('Bekor qilish', 'Отменить', 'Cancel')}</button>
        </li>))}</ul> : none('/mentors', t('Ustoz topish', 'Найти наставника', 'Find a mentor')))}
      <div className="mt-16 border-t border-taupe pt-6">
        <button className="link min-h-[44px]" onClick={() => { if (!sure) return setSure(true); reset(); notify(t('Demo ma’lumotlar tiklandi', 'Демо-данные сброшены', 'Demo data reset')) }}>{sure ? t('Tasdiqlash: hammasi o‘chirilsinmi? Yana bosing', 'Нажмите ещё раз, чтобы удалить всё', 'Press again to erase everything') : t('Demo ma’lumotlarni tiklash', 'Сбросить демо-данные', 'Reset demo data')}</button>
      </div>
    </Page>
  )
}

export function Create() {
  const { user, me, publish, notify, lang } = useStore()
  const t = useT()
  const nav = useNavigate()
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const idea = params.get('type') === 'ideas'
  const [f, setF] = useState({ title: '', category: 'business', excerpt: '', body: '', problem: state?.problem || '', solution: '' })
  const [err, setErr] = useState({})
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const cats = idea ? IDEA_CATS : STORY_CATS
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    const need = idea ? { title: 5, problem: 20, solution: 20 } : { title: 5, excerpt: 10, body: 50 }
    Object.entries(need).forEach(([k, n]) => { if (f[k].trim().length < n) x[k] = t(`Kamida ${n} ta belgi yozing.`, `Минимум ${n} символов.`, `At least ${n} characters.`) })
    setErr(x)
    if (Object.keys(x).length) return notify(t('Belgilangan maydonlarni tekshiring', 'Проверьте отмеченные поля', 'Check the marked fields'), 'error')
    const id = 'n' + Date.now().toString(36)
    const base = { id, author: user?.id || me, category: cats.some((c) => c.id === f.category) ? f.category : cats[0].id, title: f.title.trim(), date: new Date().toISOString().slice(0, 10), likes: 0, comments: [] }
    publish(idea ? 'ideas' : 'stories', idea ? { ...base, problem: f.problem.trim(), solution: f.solution.trim() } : { ...base, excerpt: f.excerpt.trim(), body: f.body.trim(), lessons: [] })
    notify(t('E’lon qilindi', 'Опубликовано', 'Published'))
    nav(`/${idea ? 'ideas' : 'stories'}/${id}`)
  }
  return (
    <div className="wrap py-12"><div className="mx-auto max-w-2xl">
      <h1 className="text-4xl">{idea ? t('Yangi g‘oya', 'Новая идея', 'New idea') : t('Yangi hikoya', 'Новая история', 'New story')}</h1>
      {!user && <p className="mt-3 text-clay">{t('Mehmon sifatida ham ulashishingiz mumkin. Yozuvingiz faqat shu brauzerda qoladi.', 'Вы можете поделиться и как гость. Запись останется только в этом браузере.', 'You can share as a guest too. Your post stays in this browser.')}</p>}
      <div className="my-6 flex gap-2">
        {[['stories', t('Hikoya', 'История', 'Story')], ['ideas', t('G‘oya', 'Идея', 'Idea')]].map(([k, l]) => <button key={k} className={(k === 'ideas') === idea ? 'chip-on' : 'chip'} aria-pressed={(k === 'ideas') === idea} onClick={() => { setParams({ type: k }, { replace: true, state }); setErr({}) }}>{l}</button>)}
      </div>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field id="title" label={t('Sarlavha', 'Заголовок', 'Title')} maxLength="120" value={f.title} onChange={up('title')} error={err.title} />
        <div><label className="label" htmlFor="cat">{t('Toifa', 'Категория', 'Category')}</label><select id="cat" className="field" value={f.category} onChange={up('category')}>{cats.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}</select></div>
        {idea ? <>
          <Field id="problem" area rows="4" label={t('Qanday muammo bor?', 'Какая проблема?', 'What is the problem?')} value={f.problem} onChange={up('problem')} error={err.problem} />
          <Field id="solution" area rows="4" label={t('Qanday yechim taklif qilasiz?', 'Какое решение?', 'Your proposed solution')} value={f.solution} onChange={up('solution')} error={err.solution} />
        </> : <>
          <Field id="excerpt" label={t('Qisqa tavsif', 'Краткое описание', 'Short description')} maxLength="200" value={f.excerpt} onChange={up('excerpt')} error={err.excerpt} />
          <Field id="body" area rows="10" label={t('Hikoyangiz', 'Ваша история', 'Your story')} value={f.body} onChange={up('body')} error={err.body} />
        </>}
        <button className="btn-dark w-full">{t('E’lon qilish', 'Опубликовать', 'Publish')}</button>
      </form>
    </div></div>
  )
}
