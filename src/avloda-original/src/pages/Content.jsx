import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, PenLine, Sparkles } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'
import { IDEA_CATS, STORY_CATS } from '../data/categories'
import { Actions, Author, Comments, Empty, Filters, Page, fmtDate, readTime } from '../components/ui.jsx'
import { IdeaCard, StoryCard } from '../components/Cards.jsx'

function List({ kind, cats, fields, Card, title, lead, cta, grid }) {
  const store = useStore()
  const t = useT()
  const [q, setQ] = useState('')
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const items = store[kind].filter((x) => (cat === 'all' || x.category === cat) && fields(x).concat(' ', store.users.find((u) => u.id === x.author)?.name || '').toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <Page title={title} lead={lead} action={<Link className="btn-dark" to={`/create?type=${kind}`}><PenLine size={18} /> {cta}</Link>}>
      <Filters cats={cats} value={cat} onChange={(c) => setParams(c === 'all' ? {} : { cat: c }, { replace: true })} query={q} onQuery={setQ} />
      {items.length ? <div className={grid}>{items.map((x) => <Card key={x.id} item={x} />)}</div>
        : <Empty title={t('Hech narsa topilmadi', 'Ничего не найдено', 'Nothing found')} text={t('Boshqa so‘z yoki toifani tanlab ko‘ring.', 'Попробуйте другое слово или категорию.', 'Try another word or category.')} />}
    </Page>
  )
}

export function Stories() {
  const t = useT()
  return <List kind="stories" cats={STORY_CATS} fields={(s) => `${s.title} ${s.excerpt} ${s.body}`} Card={({ item }) => <StoryCard story={item} />}
    title={t('Hikoyalar', 'Истории', 'Stories')} lead={t('Odamlarning tajribasi, xatolari va saboqlari.', 'Опыт, ошибки и уроки людей.', 'People’s experience, mistakes and lessons.')}
    cta={t('Hikoya yozish', 'Написать историю', 'Write a story')} grid="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3" />
}
export function Ideas() {
  const t = useT()
  return <List kind="ideas" cats={IDEA_CATS} fields={(i) => `${i.title} ${i.problem} ${i.solution}`} Card={({ item }) => <IdeaCard idea={item} />}
    title={t('G‘oyalar', 'Идеи', 'Ideas')} lead={t('Muammolar va ularga taklif qilingan yechimlar.', 'Проблемы и предлагаемые решения.', 'Problems and proposed solutions.')}
    cta={t('G‘oya e’lon qilish', 'Опубликовать идею', 'Publish an idea')} grid="grid gap-5 md:grid-cols-2 lg:grid-cols-3" />
}

function Missing({ to }) {
  const t = useT()
  return <div className="wrap py-20"><Empty title={t('Sahifa topilmadi', 'Страница не найдена', 'Not found')} text={t('Bu yozuv o‘chirilgan yoki havola noto‘g‘ri.', 'Запись удалена или ссылка неверна.', 'This item was removed or the link is wrong.')} to={to} action={t('Ro‘yxatga qaytish', 'К списку', 'Back to list')} /></div>
}
const Back = ({ to, children }) => <Link to={to} className="mb-8 inline-flex min-h-[44px] items-center gap-2 font-semibold hover:underline"><ArrowLeft size={18} /> {children}</Link>

export function StoryDetail() {
  const { id } = useParams()
  const { stories, lang } = useStore()
  const t = useT()
  const s = stories.find((x) => x.id === id)
  if (!s) return <Missing to="/stories" />
  const related = stories.filter((x) => x.id !== s.id && x.category === s.category).concat(stories.filter((x) => x.category !== s.category)).slice(0, 3)
  return (
    <article className="wrap fade py-10">
      <div className="mx-auto max-w-2xl">
        <Back to="/stories">{t('Hikoyalar', 'Истории', 'Stories')}</Back>
        <p className="kicker">{STORY_CATS.find((c) => c.id === s.category)?.[lang]}</p>
        <h1 className="mt-3 break-words text-4xl sm:text-5xl">{s.title}</h1>
        <p className="mt-5 break-words font-serif text-xl italic text-clay">{s.excerpt}</p>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-taupe py-4">
          <Author id={s.author} />
          <span className="text-sm text-clay">{fmtDate(s.date)} · {readTime(s.body)} {t('daqiqa', 'мин', 'min')}</span>
        </div>
        <div className="mt-8 space-y-5 text-lg leading-8">{s.body.split(/\n+/).map((p, n) => <p key={n} className="break-words">{p}</p>)}</div>
        <div className="mt-10 flex flex-wrap justify-between gap-3">
          <Actions kind="stories" item={s} />
          <Link to={`/ai?story=${s.id}`} className="btn-line !min-h-[44px]"><Sparkles size={17} /> {t('AI bilan tahlil (demo)', 'Разбор с ИИ (демо)', 'Analyse with AI (demo)')}</Link>
        </div>
        <Comments kind="stories" item={s} />
      </div>
      <h2 className="mb-6 mt-20 text-2xl">{t('Yana o‘qing', 'Читайте также', 'Read next')}</h2>
      <div className="grid gap-8 md:grid-cols-3">{related.map((r) => <StoryCard key={r.id} story={r} />)}</div>
    </article>
  )
}

export function IdeaDetail() {
  const { id } = useParams()
  const { ideas, lang } = useStore()
  const t = useT()
  const i = ideas.find((x) => x.id === id)
  if (!i) return <Missing to="/ideas" />
  return (
    <article className="wrap fade py-10">
      <div className="mx-auto max-w-2xl">
        <Back to="/ideas">{t('G‘oyalar', 'Идеи', 'Ideas')}</Back>
        <p className="kicker">{IDEA_CATS.find((c) => c.id === i.category)?.[lang]} · {fmtDate(i.date)}</p>
        <h1 className="mt-3 break-words text-4xl sm:text-5xl">{i.title}</h1>
        <div className="my-6"><Author id={i.author} /></div>
        <h2 className="mt-8 text-2xl">{t('Muammo', 'Проблема', 'Problem')}</h2>
        <p className="mt-2 whitespace-pre-wrap break-words text-lg">{i.problem}</p>
        <h2 className="mt-8 text-2xl">{t('Taklif qilingan yechim', 'Предлагаемое решение', 'Proposed solution')}</h2>
        <p className="mb-8 mt-2 whitespace-pre-wrap break-words text-lg">{i.solution}</p>
        <Actions kind="ideas" item={i} />
        <Comments kind="ideas" item={i} />
      </div>
    </article>
  )
}
