import { useState } from 'react'
import { CheckCircle2, ChevronDown, Clock } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'
import { MENTORS } from '../data/people'
import { LESSONS } from '../data/lessons'
import { Avatar, Empty, Filters, Modal, NeedLogin, Page } from '../components/ui.jsx'

const FIELDS = [
  { id: 'business', uz: 'Biznes', ru: 'Бизнес', en: 'Business' }, { id: 'tech', uz: 'Texnologiya', ru: 'Технологии', en: 'Technology' },
  { id: 'education', uz: 'Ta’lim', ru: 'Образование', en: 'Education' }, { id: 'marketing', uz: 'Marketing', ru: 'Маркетинг', en: 'Marketing' },
  { id: 'finance', uz: 'Moliya', ru: 'Финансы', en: 'Finance' }, { id: 'craft', uz: 'Hunar', ru: 'Ремесло', en: 'Crafts' },
]

function RequestForm({ mentor, onClose }) {
  const { user, requestMentor, notify } = useStore()
  const t = useT()
  const [topic, setTopic] = useState(mentor.topics[0])
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  if (!user) return <NeedLogin />
  const send = (e) => {
    e.preventDefault()
    if (msg.trim().length < 10) return setErr(t('Xabarni kamida 10 ta belgidan yozing.', 'Сообщение — минимум 10 символов.', 'Write at least 10 characters.'))
    requestMentor({ id: Date.now().toString(36), userId: user.id, mentorId: mentor.id, topic, msg: msg.trim(), date: new Date().toISOString().slice(0, 10) })
    notify(t('Demo so‘rov saqlandi. Kabinetda ko‘rasiz.', 'Демо-запрос сохранён, он в кабинете.', 'Demo request saved. See your dashboard.'))
    onClose()
  }
  return (
    <form onSubmit={send} className="space-y-4">
      <p className="text-sm text-clay">{t('Bu demo: so‘rov hech kimga yuborilmaydi.', 'Это демо: запрос никому не отправляется.', 'This is a demo: nothing is actually sent.')}</p>
      <div><label className="label" htmlFor="topic">{t('Mavzu', 'Тема', 'Topic')}</label>
        <select id="topic" className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>{mentor.topics.map((x) => <option key={x}>{x}</option>)}</select></div>
      <div><label className="label" htmlFor="msg">{t('Nimada yordam kerak?', 'С чем нужна помощь?', 'What do you need help with?')}</label>
        <textarea id="msg" rows="4" className="field" value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
      {err && <p role="alert" className="text-sm font-semibold text-red-800">⚠ {err}</p>}
      <button className="btn-dark w-full">{t('So‘rov yuborish (demo)', 'Отправить запрос (демо)', 'Send request (demo)')}</button>
    </form>
  )
}

export function Mentors() {
  const t = useT()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(null)
  const list = MENTORS.filter((m) => (cat === 'all' || m.field === cat) && `${m.name} ${m.role} ${m.bio} ${m.topics.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <Page title={t('Ustozlar', 'Наставники', 'Mentors')} lead={t('Namunaviy profillar. Bu shaxslar o‘ylab topilgan va tekshirilgan mutaxassis emas.', 'Примеры профилей. Люди вымышленные, не проверенные специалисты.', 'Sample profiles. These people are fictional, not verified professionals.')}>
      <Filters cats={FIELDS} value={cat} onChange={setCat} query={q} onQuery={setQ} />
      {!list.length && <Empty title={t('Ustoz topilmadi', 'Никого не найдено', 'No mentor found')} text={t('Qidiruvni o‘zgartiring.', 'Измените запрос.', 'Change your search.')} />}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <article key={m.id} className="card flex flex-col p-6">
            <div className="flex items-center gap-4"><Avatar name={m.name} size={60} /><div><h3 className="text-xl">{m.name}</h3><p className="text-sm text-clay">{m.role} · {m.years} {t('yil', 'лет', 'yrs')} · demo</p></div></div>
            <ul className="my-4 flex flex-1 flex-wrap content-start gap-2">{m.topics.map((x) => <li key={x} className="rounded-full border border-taupe px-3 py-1 text-sm">{x}</li>)}</ul>
            <div className="grid gap-2">
              <button className="btn-line" onClick={() => setOpen({ m, mode: 'bio' })}>{t('Profilni ko‘rish', 'Профиль', 'View profile')}</button>
              <button className="btn-dark" onClick={() => setOpen({ m, mode: 'request' })}>{t('Maslahat so‘rash', 'Запросить наставничество', 'Request mentorship')}</button>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <Modal title={open.m.name} onClose={() => setOpen(null)}>
          {open.mode === 'request' ? <RequestForm mentor={open.m} onClose={() => setOpen(null)} /> : (
            <>
              <p className="kicker">{open.m.role} · {open.m.years} {t('yillik tajriba', 'лет опыта', 'years of experience')} · demo</p>
              <p className="my-4">{open.m.bio}</p>
              <p className="label">{t('Maslahat mavzulari', 'Темы', 'Mentoring topics')}</p>
              <ul className="mb-6 list-disc pl-5">{open.m.topics.map((x) => <li key={x}>{x}</li>)}</ul>
              <button className="btn-dark w-full" onClick={() => setOpen({ ...open, mode: 'request' })}>{t('Maslahat so‘rash', 'Запросить наставничество', 'Request mentorship')}</button>
            </>
          )}
        </Modal>
      )}
    </Page>
  )
}

export function Tech() {
  const { has, toggle, notify, me, done } = useStore()
  const t = useT()
  const [open, setOpen] = useState(null)
  const count = (done[me] || []).length
  return (
    <Page title="AVLODA Tech" lead={t('Sodda tildagi qisqa darslar. O‘z tezligingizda o‘rganing.', 'Короткие уроки простым языком. В своём темпе.', 'Short lessons in plain language, at your own pace.')}>
      <div className="mb-8 max-w-md">
        <p className="label">{t('O‘zlashtirildi', 'Пройдено', 'Completed')}: {count} / {LESSONS.length}</p>
        <div className="h-2 bg-taupe/50" role="progressbar" aria-valuenow={count} aria-valuemax={LESSONS.length}><div className="h-full bg-moss" style={{ width: `${(count / LESSONS.length) * 100}%` }} /></div>
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2">
        {LESSONS.map((l) => {
          const isOpen = open === l.id
          const ok = has('done', l.id)
          return (
            <article key={l.id} className="card p-6">
              <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-umber"><span>{l.level}</span><span className="inline-flex items-center gap-1"><Clock size={15} /> {l.minutes} {t('daqiqa', 'мин', 'min')}</span>{ok && <span className="inline-flex items-center gap-1 text-moss"><CheckCircle2 size={16} /> {t('Tugatildi', 'Пройдено', 'Done')}</span>}</p>
              <h3 className="mt-3 text-2xl">{l.title}</h3>
              <p className="mt-2 text-clay">{l.summary}</p>
              {isOpen && (
                <div className="mt-5 border-t border-taupe pt-4">
                  <ol className="list-decimal space-y-2 pl-5">{l.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                  <p className="mt-4 border border-brown p-3">{l.tip}</p>
                  <button className="btn-line mt-4" onClick={() => { toggle('done', l.id); notify(ok ? t('Belgi olib tashlandi', 'Отметка снята', 'Mark removed') : t('Dars tugatildi', 'Урок пройден', 'Lesson completed')) }}>{ok ? t('Belgini olib tashlash', 'Снять отметку', 'Mark as not done') : t('Tugatdim', 'Я прошёл', 'Mark as done')}</button>
                </div>
              )}
              <button className="btn-dark mt-5" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : l.id)}>{isOpen ? t('Yopish', 'Закрыть', 'Close') : t('Darsni ochish', 'Открыть урок', 'Open lesson')} <ChevronDown size={18} className={isOpen ? 'rotate-180' : ''} /></button>
            </article>
          )
        })}
      </div>
    </Page>
  )
}

export function About() {
  const t = useT()
  return (
    <Page title={t('AVLODA haqida', 'Об AVLODA', 'About AVLODA')} lead={t('O‘tmish kelajakka ilhom beradi.', 'Прошлое вдохновляет будущее.', 'The past inspires the future.')}>
      <div className="max-w-2xl space-y-5 text-lg">
        <p>{t('AVLODA turli avlodlarni bilim, hayotiy tajriba va zamonaviy texnologiya orqali bog‘laydigan bilim ekotizimi.', 'AVLODA — экосистема знаний, связывающая поколения через опыт и технологии.', 'AVLODA is a knowledge ecosystem connecting generations through experience and technology.')}</p>
        <p>{t('Bilim ikki tomonga oqadi: tajribali odam biznes va hayot haqida, yosh odam AI va raqamli vositalar haqida o‘rgatishi mumkin. Teskarisi ham to‘g‘ri.', 'Знания идут в обе стороны: один учит бизнесу и жизни, другой — ИИ и цифровым инструментам. И наоборот.', 'Knowledge flows both ways: one person teaches business and life, another AI and digital tools, and the reverse is just as true.')}</p>
        <p>{t('Boshlang‘ich bozorimiz: O‘zbekiston. Hozir bu investorlar, universitetlar, ustozlar va ilk foydalanuvchilar uchun demo.', 'Первый рынок — Узбекистан. Сейчас это демо для инвесторов, вузов, наставников и первых пользователей.', 'Our first market is Uzbekistan. This is a demo for investors, universities, mentors and early users.')}</p>
      </div>
    </Page>
  )
}

export function Legal({ kind }) {
  const t = useT()
  const privacy = kind === 'privacy'
  const items = privacy ? [
    t('Demo kiritgan ma’lumotlaringizni faqat shu brauzerda saqlaydi.', 'Демо хранит введённые данные только в этом браузере.', 'The demo stores what you enter only in this browser.'),
    t('Ma’lumot serverga yuborilmaydi. Shriftlar Google Fonts’dan yuklanadi.', 'Данные не отправляются на сервер. Шрифты загружаются из Google Fonts.', 'Nothing is sent to a server. Fonts load from Google Fonts.'),
    t('Haqiqiy parol yoki shaxsiy ma’lumot kiritmang.', 'Не вводите настоящие пароли и личные данные.', 'Do not enter real passwords or personal data.'),
    t('Kabinetdagi “Demo ma’lumotlarni tiklash” tugmasi hammasini o‘chiradi.', 'Кнопка сброса в кабинете удаляет всё.', 'The reset button in the dashboard deletes everything.'),
  ] : [
    t('Bu sinov versiyasi, haqiqiy xizmat emas.', 'Это тестовая версия, не настоящий сервис.', 'This is a trial version, not a live service.'),
    t('Profillar va kontent namunaviy.', 'Профили и контент вымышленные.', 'Profiles and content are samples.'),
    t('Hurmat bilan yozing va boshqalarning ma’lumotini ruxsatsiz joylamang.', 'Пишите уважительно и не публикуйте чужие данные.', 'Be respectful and don’t post others’ data.'),
    t('Ishga tushirishdan oldin huquqshunos tayyorlagan to‘liq matn kerak.', 'Перед запуском нужен полный текст от юриста.', 'A full text reviewed by a lawyer is needed before launch.'),
  ]
  return <Page title={privacy ? 'Privacy Policy' : 'Terms of Service'} lead={t('Qoralama matn', 'Черновик', 'Draft text')}><ul className="max-w-2xl list-disc space-y-3 pl-5 text-lg">{items.map((x) => <li key={x}>{x}</li>)}</ul></Page>
}

export function NotFound() {
  const t = useT()
  return <div className="wrap py-24"><Empty title={t('Sahifa topilmadi', 'Страница не найдена', 'Page not found')} text={t('Havola noto‘g‘ri bo‘lishi mumkin.', 'Возможно, ссылка неверна.', 'The link may be wrong.')} to="/" action={t('Bosh sahifa', 'На главную', 'Home')} /></div>
}
