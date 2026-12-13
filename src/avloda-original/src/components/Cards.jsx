import { Link } from 'react-router-dom'
import { useStore, useT } from '../lib/store.jsx'
import { IDEA_CATS, STORY_CATS } from '../data/categories'
import { Actions, Author, fmtDate, readTime } from './ui.jsx'

export function StoryCard({ story }) {
  const { lang } = useStore()
  const t = useT()
  return (
    <article className="flex min-w-0 flex-col border-t-2 border-ink pt-5">
      <p className="kicker">{STORY_CATS.find((c) => c.id === story.category)?.[lang]}</p>
      <h3 className="mt-2 break-words text-2xl"><Link className="hover:text-moss hover:underline" to={`/stories/${story.id}`}>{story.title}</Link></h3>
      <p className="mt-3 flex-1 break-words text-clay">{story.excerpt}</p>
      <p className="mt-4 text-xs text-clay">{fmtDate(story.date)} · {readTime(story.body)} {t('daqiqa o‘qish', 'мин чтения', 'min read')}</p>
      <div className="my-3"><Author id={story.author} /></div>
      <Actions kind="stories" item={story} />
    </article>
  )
}

export function IdeaCard({ idea }) {
  const { lang } = useStore()
  const t = useT()
  return (
    <article className="card flex min-w-0 flex-col p-6">
      <p className="kicker">{IDEA_CATS.find((c) => c.id === idea.category)?.[lang]}</p>
      <h3 className="mt-2 break-words text-2xl"><Link className="hover:underline" to={`/ideas/${idea.id}`}>{idea.title}</Link></h3>
      <p className="mt-3 flex-1 break-words text-clay"><strong className="text-ink">{t('Muammo:', 'Проблема:', 'Problem:')}</strong> {idea.problem}</p>
      <div className="my-3"><Author id={idea.author} /></div>
      <Actions kind="ideas" item={idea} />
    </article>
  )
}
