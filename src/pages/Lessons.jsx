import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useStore, useT } from '../lib/store'
import { pickFrom } from '../lib/i18n'
import { getLesson, getNextLesson, lessons, tracks } from '../data/videos'
import VideoPlayer from '../components/lessons/VideoPlayer'
import LessonCard from '../components/lessons/LessonCard'
import { useSpeech } from '../components/lessons/useSpeech'
import Reveal from '../components/Reveal'

function matches(value, query) {
  return String(value || '').toLowerCase().includes(query)
}

export default function Lessons() {
  const { t, lang, animations, textScale, increaseText, decreaseText, lessonProgress, lastLessonId, guideSeen, updateLesson, setLastLesson, markGuideSeen } = useStore()
  const [selectedId, setSelectedId] = useState(() => (lastLessonId && lessons.some((l) => l.id === lastLessonId) ? lastLessonId : lessons[0].id))
  const [search, setSearch] = useState('')
  const [showGuide, setShowGuide] = useState(() => !guideSeen)
  const playerRef = useRef(null)

  const selected = getLesson(selectedId)
  const next = getNextLesson(selected.id)
  const selectedDone = Boolean(lessonProgress[selected.id]?.done)

  const speechText = useMemo(() => {
    const title = selected.title[lang] || selected.title.uz
    const steps = selected.steps.map((step) => step[lang] || step.uz).join('. ')
    return `${title}. ${steps}.`
  }, [selected, lang])
  const speech = useSpeech(speechText, lang)

  const selectLesson = useCallback(
    (id) => {
      setSelectedId(id)
      setLastLesson(id)
      const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      window.requestAnimationFrame(() => {
        playerRef.current?.scrollIntoView({ behavior: reduced || !animations ? 'auto' : 'smooth', block: 'start' })
      })
    },
    [animations, setLastLesson],
  )

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return lessons
    return lessons.filter((lesson) =>
      ['uz', 'ru', 'en'].some(
        (code) => matches(lesson.title[code], query) || matches(lesson.summary[code], query) || lesson.steps.some((step) => matches(step[code], query)),
      ),
    )
  }, [search])

  const trackProgress = useMemo(
    () =>
      tracks.map((track) => {
        const items = lessons.filter((lesson) => lesson.track === track.id)
        const done = items.filter((lesson) => lessonProgress[lesson.id]?.done).length
        return { ...track, done, total: items.length }
      }),
    [lessonProgress],
  )

  const savePosition = useCallback((id, position) => {
    const old = lessonProgress[id]?.position || 0
    if (Math.abs(old - position) < 2) return
    updateLesson(id, { position })
  }, [lessonProgress, updateLesson])

  const toggleDone = () => updateLesson(selected.id, { done: !lessonProgress[selected.id]?.done })

  const dismissGuide = () => {
    setShowGuide(false)
    markGuideSeen()
  }

  const showContinue = Boolean(lastLessonId && lastLessonId !== selected.id && lessons.some((l) => l.id === lastLessonId))
  const continueLesson = getLesson(lastLessonId || selected.id)

  return (
    <section className="wrap py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="kicker">AVLODA · {t('Darsliklar', 'Уроки', 'Lessons')}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{t('Video darsliklar', 'Видеоуроки', 'Video lessons')}</h1>
          <p className="mt-2 max-w-2xl text-lg text-clay">
            {t('Qisqa darslar. Har birini o‘zingizcha sur’atda ko‘ring. Raqamli va hayotiy ko‘nikmalar bir joyda.', 'Короткие уроки. Смотрите их в своём темпе. Цифровые и жизненные навыки в одном месте.', 'Short lessons. Watch them at your own pace. Digital and life skills in one place.')}
          </p>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label={t('Matn hajmi', 'Размер текста', 'Text size')}>
          <button type="button" className="btn-line min-w-[4rem] !px-3" onClick={decreaseText} aria-label={t('Matnni kichiklashtirish', 'Уменьшить текст', 'Make text smaller')}>A−</button>
          <output className="min-w-[3.5rem] text-center tabular-nums" aria-live="polite">{Math.round(textScale * 100)}%</output>
          <button type="button" className="btn-line min-w-[4rem] !px-3" onClick={increaseText} aria-label={t('Matnni kattalashtirish', 'Увеличить текст', 'Make text bigger')}>A+</button>
        </div>
      </div>

      {showGuide && (
        <div className="card mt-6 border-brown p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-2xl">{t('Bu sahifa qanday ishlaydi', 'Как работает эта страница', 'How this page works')}</h2>
            <button type="button" className="btn-line !px-4" onClick={dismissGuide}>{t('O‘tkazib yuborish', 'Пропустить', 'Skip')}</button>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-clay">
            <li>{t('Darsni tanlang va qadamlarni o‘qing.', 'Выберите урок и прочитайте шаги.', 'Choose a lesson and read the steps.')}</li>
            <li>{t('Tushundingizmi? “Tushundim” tugmasini bosing.', 'Поняли? Нажмите «Я понял(а)».', 'Understood? Press “I understood”.')}</li>
            <li>{t('Matn kichik bo‘lsa, A+ tugmasini bosing.', 'Если текст мелкий, нажмите A+.', 'If the text is small, press A+.')}</li>
          </ul>
        </div>
      )}

      {showContinue && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] bg-moss px-5 py-4 text-ivory">
          <p className="font-semibold">
            {t('To‘xtagan joyingizdan davom eting', 'Продолжите с того места, где остановились', 'Continue where you stopped')}:{' '}
            <span className="font-serif text-xl">{continueLesson.title[lang] || continueLesson.title.uz}</span>
          </p>
          <button type="button" className="btn bg-ivory text-ink" onClick={() => selectLesson(continueLesson.id)}>
            {t('Davom etish', 'Продолжить', 'Continue')}
          </button>
        </div>
      )}

      <div ref={playerRef} className="card mt-8 scroll-mt-24 p-5 depth sm:p-6">
        <p className="kicker">
          {pickFrom(lang, tracks.find((track) => track.id === selected.track)?.title)} · {t('Dars', 'Урок', 'Lesson')}{' '}
          {lessons.findIndex((lesson) => lesson.id === selected.id) + 1} / {lessons.length}
        </p>
        <h2 className="mt-1 text-3xl sm:text-4xl">{selected.title[lang] || selected.title.uz}</h2>
        <p className="mt-2 text-clay">{selected.summary[lang] || selected.summary.uz}</p>

        <div className="mt-5">
          <VideoPlayer lesson={{ ...selected, lang }} onTimeUpdate={savePosition} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl">{t('Qadamlar', 'Шаги', 'Steps')}</h3>
            <ol className="mt-3 space-y-3">
              {selected.steps.map((step, index) => (
                <li key={index} className="flex gap-3 rounded-[3px] bg-taupe/20 px-4 py-3">
                  <span className="font-bold text-umber" aria-hidden="true">{index + 1}.</span>
                  <span>{step[lang] || step.uz}</span>
                </li>
              ))}
            </ol>
            {speech.supported && (
              <button type="button" className="btn-line mt-4" aria-pressed={speech.speaking} onClick={speech.speaking ? speech.stop : speech.speak}>
                {speech.speaking ? t('O‘qishni to‘xtatish', 'Остановить чтение', 'Stop reading') : t('O‘qib berish', 'Прочитать вслух', 'Read aloud')}
              </button>
            )}
          </div>

          <div className="flex flex-col justify-end gap-3">
            <button type="button" className={selectedDone ? 'btn-sand' : 'btn-dark'} aria-pressed={selectedDone} onClick={toggleDone}>
              {selectedDone ? t('Tugallandi', 'Завершено', 'Completed') : t('Tushundim', 'Я понял(а)', 'I understood')}
            </button>
            <button type="button" className="btn-line" disabled={!next} onClick={() => next && selectLesson(next.id)}>
              {next ? t('Keyingi dars', 'Следующий урок', 'Next lesson') : t('Oxirgi dars', 'Последний урок', 'Last lesson')}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <label htmlFor="lesson-search" className="block text-[1.1rem] font-semibold">
          {t('Dars qidirish', 'Поиск урока', 'Search lessons')}
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          <input
            id="lesson-search"
            type="search"
            className="field flex-1"
            value={search}
            placeholder={t('Masalan: fayl yoki suhbat', 'Например: файл или собеседование', 'For example: file or interview')}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button type="button" className="btn-line" onClick={() => setSearch('')}>
              {t('Qidiruvni tozalash', 'Очистить поиск', 'Clear search')}
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 && <p className="card mt-5 p-5 text-clay">{t('Hech narsa topilmadi. Boshqa so‘z sinang.', 'Ничего не найдено. Попробуйте другое слово.', 'Nothing found. Try another word.')}</p>}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {trackProgress.map((track) => {
          const items = filtered.filter((lesson) => lesson.track === track.id)
          if (search && items.length === 0) return null
          const percent = track.total ? Math.round((track.done / track.total) * 100) : 0
          return (
            <Reveal key={track.id} className="card p-5 sm:p-6">
              <h2 className="text-2xl sm:text-3xl">{pickFrom(lang, track.title)}</h2>
              <p className="mt-1 text-clay">{pickFrom(lang, track.desc)}</p>

              <div className="mt-4">
                <div className="flex flex-wrap justify-between gap-2 text-[0.95rem] font-semibold">
                  <span>{t('Natija', 'Прогресс', 'Progress')}</span>
                  <span>
                    {track.done} / {track.total} {t('tugallandi', 'завершено', 'completed')}
                  </span>
                </div>
                <div
                  className="mt-2 h-3 w-full overflow-hidden rounded-full bg-taupe/50"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={track.total}
                  aria-valuenow={track.done}
                  aria-label={`${pickFrom(lang, track.title)} — ${t('Natija', 'Прогресс', 'Progress')}`}
                >
                  <div className="h-full rounded-full bg-moss transition-[width]" style={{ width: `${percent}%` }} />
                </div>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {items.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    index={lessons.filter((item) => item.track === lesson.track).findIndex((item) => item.id === lesson.id)}
                    total={lessons.filter((item) => item.track === lesson.track).length}
                    active={lesson.id === selected.id}
                    done={Boolean(lessonProgress[lesson.id]?.done)}
                    onSelect={selectLesson}
                  />
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
