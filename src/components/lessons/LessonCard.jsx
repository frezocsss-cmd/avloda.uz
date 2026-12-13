import { memo } from 'react'
import { useStore, useT } from '../../lib/store'

function LessonCard({ lesson, index, total, active, done, onSelect }) {
  const { lang } = useStore()
  const t = useT()
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(lesson.id)}
        aria-current={active ? 'true' : undefined}
        className={`flex min-h-touch w-full flex-col items-start rounded-[3px] border-2 p-4 text-left transition-colors ${
          active ? 'border-brown bg-brown/20' : 'border-taupe/70 bg-paper hover:border-moss'
        }`}
      >
        <span className="text-[0.85rem] font-bold text-umber">
          {t('Dars', 'Урок', 'Lesson')} {index + 1} / {total}
        </span>
        <span className="mt-1 font-serif text-xl font-semibold leading-snug">{lesson.title[lang] || lesson.title.uz}</span>
        <span className="mt-1 text-[0.98rem] text-clay">{lesson.summary[lang] || lesson.summary.uz}</span>
        {done && <span className="mt-2 text-[0.9rem] font-bold text-moss">{t('Tugallandi', 'Завершено', 'Completed')}</span>}
      </button>
    </li>
  )
}

export default memo(LessonCard)
