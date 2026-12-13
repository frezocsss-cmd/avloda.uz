// LOCAL DEMO ONLY: rule-based text processing, no AI model or API is called.
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useStore, useT } from '../lib/store.jsx'
import { STORY_CATS } from '../data/categories'
import { MENTORS } from '../data/people'
import { Page } from '../components/ui.jsx'

const WORDS = {
  business: ['biznes', 'mijoz', 'savdo', 'do‘kon', 'daromad', 'foyda', 'бизнес', 'клиент', 'business', 'customer'],
  life: ['oila', 'hayot', 'nabira', 'farzand', 'семь', 'жизн', 'family', 'life'],
  career: ['ish', 'kasb', 'suhbat', 'o‘qituvchi', 'o‘qish', 'работ', 'карьер', 'job', 'career'],
  tech: ['kompyuter', 'dastur', 'texnologiya', 'ai', 'telefon', 'технолог', 'computer', 'code'],
  mistakes: ['xato', 'rad', 'yo‘qot', 'ошиб', 'mistake', 'fail'],
  growth: ['odat', 'o‘zim', 'reja', 'vaqt', 'привыч', 'habit', 'growth'],
}
export function categorize(text) {
  const words = text.toLowerCase().replace(/['`ʻʼ’]/g, '‘').split(/[^\p{L}‘]+/u)
  const scores = Object.entries(WORDS).map(([id, keys]) => [id, words.filter((w) => keys.some((k) => (k.length < 4 ? w === k : w.startsWith(k)))).length])
  return scores.sort((a, b) => b[1] - a[1])[0]
}
const sentences = (s) => s.match(/[^.!?\n]+[.!?]?/g)?.map((x) => x.trim()).filter(Boolean) || []

export default function Ai() {
  const { stories, lang } = useStore()
  const t = useT()
  const [params] = useSearchParams()
  const initialStory = params.get('story')
  const [tool, setTool] = useState('summary')
  const [sid, setSid] = useState(stories.some((s) => s.id === initialStory) ? initialStory : stories[0].id)
  const [text, setText] = useState('')
  const [mentor, setMentor] = useState(MENTORS[0].id)
  const [result, setResult] = useState(null)
  const [err, setErr] = useState('')

  const tools = [
    ['summary', t('Hikoyani qisqartirish', 'Краткое содержание', 'Summarise a story'), 'story'],
    ['lessons', t('Asosiy saboqlar', 'Главные уроки', 'Key lessons'), 'story'],
    ['related', t('O‘xshash hikoyalar', 'Похожие истории', 'Related stories'), 'story'],
    ['category', t('Tajribani toifalash', 'Определить категорию', 'Categorise experience'), 'text'],
    ['idea', t('G‘oyani shakllantirish', 'Оформить идею', 'Shape an idea'), 'text'],
    ['questions', t('Ustozga savollar', 'Вопросы наставнику', 'Mentor questions'), 'mentor'],
  ]
  const input = tools.find((x) => x[0] === tool)[2]

  const run = (e) => {
    e.preventDefault(); setErr('')
    if (input === 'text' && text.trim().length < 15) { setResult(null); return setErr(t('Kamida 15 ta belgi yozing.', 'Напишите минимум 15 символов.', 'Write at least 15 characters.')) }
    const s = stories.find((x) => x.id === sid)
    if (tool === 'summary') setResult({ lines: [s.excerpt, ...sentences(s.body).slice(0, 2)] })
    if (tool === 'lessons') setResult({ lines: s.lessons?.length ? s.lessons : sentences(s.body).slice(-3) })
    if (tool === 'related') {
      const words = new Set(s.body.toLowerCase().split(/\W+/).filter((w) => w.length > 5))
      const score = (x) => (x.category === s.category ? 20 : 0) + x.body.toLowerCase().split(/\W+/).filter((w) => words.has(w)).length
      setResult({ links: stories.filter((x) => x.id !== s.id).sort((a, b) => score(b) - score(a)).slice(0, 3) })
    }
    if (tool === 'category') {
      const [id, n] = categorize(text)
      setResult(n ? { lines: [`${t('Taklif', 'Предложение', 'Suggestion')}: ${STORY_CATS.find((c) => c.id === id)[lang]}`] } : { lines: [t('Kalit so‘z topilmadi. Toifani o‘zingiz tanlang.', 'Ключевые слова не найдены. Выберите категорию сами.', 'No keywords found. Choose a category yourself.')] })
    }
    if (tool === 'idea') {
      const first = sentences(text)[0]
      setResult({ lines: [`${t('Muammo', 'Проблема', 'Problem')}: ${first}`, t('Kimga qiyin: bu muammoga duch keladigan 3 kishini yozing.', 'Кому трудно: назовите 3 человек с этой проблемой.', 'Who struggles: name 3 people with this problem.'), t('Yechim: eng kichik sinov versiyasi qanday bo‘ladi?', 'Решение: какой будет самая маленькая версия?', 'Solution: what is the smallest test version?'), t('Tekshirish: bir haftada nimani o‘lchaysiz?', 'Проверка: что вы измерите за неделю?', 'Check: what will you measure in a week?')], idea: text })
    }
    if (tool === 'questions') {
      const m = MENTORS.find((x) => x.id === mentor)
      const questions = (topic) => [
        t(`“${topic}” bo‘yicha boshlovchi eng ko‘p qaysi xatoni qiladi?`, `Какую ошибку чаще всего допускают новички в теме «${topic}»?`, `What mistake do beginners make most often in “${topic}”?`),
        t(`“${topic}” ni o‘rganishni bugun boshlasangiz, birinchi qadamingiz nima bo‘lardi?`, `Если бы вы начали изучать «${topic}» сегодня, что было бы первым шагом?`, `If you started learning “${topic}” today, what would your first step be?`),
        t(`“${topic}” haqida sizga kech tushunarli bo‘lgan narsa nima?`, `Что в теме «${topic}» стало понятно вам только позже?`, `What about “${topic}” became clear to you only later?`),
      ]
      setResult({ lines: m.topics.map((topic, n) => questions(topic)[n % 3]) })
    }
  }

  return (
    <Page title="AVLODA AI" lead={t('Bilim yordamchisi.', 'Помощник по знаниям.', 'A knowledge assistant.')}>
      <p className="mb-8 border-2 border-umber p-4 font-semibold">{t('Demo rejim: haqiqiy AI ulanmagan. Javoblar shu brauzerdagi oddiy qoidalar va tayyor shablonlar bilan tuziladi.', 'Демо-режим: настоящий ИИ не подключён. Ответы строятся простыми правилами и шаблонами в браузере.', 'Demo mode: no real AI is connected. Answers come from simple rules and templates in your browser.')}</p>
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-2">
          {tools.map(([id, label]) => <button key={id} aria-pressed={tool === id} className={`min-h-[52px] rounded-[3px] border px-4 text-left font-semibold ${tool === id ? 'border-ink bg-ink text-ivory' : 'border-taupe'}`} onClick={() => { setTool(id); setResult(null); setErr('') }}>{label}</button>)}
        </div>
        <div className="min-w-0">
          <form onSubmit={run} className="card p-6">
            {input === 'story' && <><label className="label" htmlFor="s">{t('Hikoyani tanlang', 'Выберите историю', 'Choose a story')}</label><select id="s" className="field" value={sid} onChange={(e) => { setSid(e.target.value); setResult(null) }}>{stories.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select></>}
            {input === 'text' && <><label className="label" htmlFor="x">{tool === 'idea' ? t('G‘oya yoki muammoni yozing', 'Опишите идею или проблему', 'Describe your idea or problem') : t('Tajribangizni yozing', 'Опишите свой опыт', 'Describe your experience')}</label><textarea id="x" rows="5" className="field" value={text} onChange={(e) => setText(e.target.value)} /></>}
            {input === 'mentor' && <><label className="label" htmlFor="m">{t('Ustozni tanlang', 'Выберите наставника', 'Choose a mentor')}</label><select id="m" className="field" value={mentor} onChange={(e) => { setMentor(e.target.value); setResult(null) }}>{MENTORS.map((m) => <option key={m.id} value={m.id}>{m.name} · {m.role}</option>)}</select></>}
            {err && <p role="alert" className="mt-2 text-sm font-semibold text-red-800">⚠ {err}</p>}
            <button className="btn-dark mt-4">{t('Bajarish', 'Выполнить', 'Run')}</button>
          </form>
          <div aria-live="polite">
            {result && (
              <div className="fade mt-5 border-t-2 border-ink pt-5">
                <p className="kicker">{t('Demo natija', 'Демо-результат', 'Demo result')}</p>
                {result.lines && <ul className="mt-3 list-disc space-y-2 pl-5 text-lg">{result.lines.map((l, n) => <li key={n} className="break-words">{l}</li>)}</ul>}
                {result.links && <ul className="mt-3 space-y-3">{result.links.map((s) => <li key={s.id}><Link className="link" to={`/stories/${s.id}`}>{s.title}</Link></li>)}</ul>}
                {result.idea && <Link className="btn-line mt-5" to="/create?type=ideas" state={{ problem: result.idea }}>{t('G‘oya sifatida yozish', 'Оформить как идею', 'Turn into an idea')}</Link>}
              </div>
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}
