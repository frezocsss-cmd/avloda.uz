import { useEffect, useReducer, useRef } from 'react'
import { useStore, useT } from '../../lib/store'

const initialState = {
  playing: false,
  speed: 1,
  subtitles: false,
  fullscreen: false,
  time: 0,
  duration: 0,
  notice: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'reset':
      return { ...initialState }
    case 'play':
      return { ...state, playing: true, notice: '' }
    case 'pause':
      return { ...state, playing: false }
    case 'speed':
      return { ...state, speed: action.value, notice: '' }
    case 'subtitles':
      return { ...state, subtitles: !state.subtitles }
    case 'fullscreen':
      return { ...state, fullscreen: action.value }
    case 'time':
      return { ...state, time: action.time }
    case 'duration':
      return { ...state, duration: action.duration }
    case 'notice':
      return { ...state, notice: action.value }
    default:
      return state
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

export default function VideoPlayer({ lesson, onTimeUpdate }) {
  const { lang } = useStore()
  const t = useT()
  const [state, dispatch] = useReducer(reducer, initialState)
  const videoRef = useRef(null)
  const shellRef = useRef(null)
  const hasSource = Boolean(lesson.src || lesson.youtubeId)
  const hasSubtitles = (lesson.subtitles || []).length > 0

  useEffect(() => {
    dispatch({ type: 'reset' })
  }, [lesson.id])

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = state.speed
  }, [state.speed])

  useEffect(() => {
    if (!state.notice) return undefined
    const timer = window.setTimeout(() => dispatch({ type: 'notice', value: '' }), 4000)
    return () => window.clearTimeout(timer)
  }, [state.notice])

  useEffect(() => {
    const onChange = () => dispatch({ type: 'fullscreen', value: document.fullscreenElement === shellRef.current })
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const soon = t('Video tez orada qo‘shiladi', 'Видео скоро появится', 'Video coming soon')
  const soonNote = t('Hozircha qadamlarni o‘qishingiz va o‘qib berishdan foydalanishingiz mumkin.', 'Пока можно прочитать шаги и включить чтение вслух.', 'For now you can read the steps and use read aloud.')

  function showMissing() {
    dispatch({ type: 'notice', value: hasSubtitles ? t('Subtitrlar hali tayyor emas', 'Субтитры пока не готовы', 'Subtitles are not ready yet') : soon })
  }

  async function togglePlay() {
    if (!hasSource) return showMissing()
    const video = videoRef.current
    if (!video) return undefined
    try {
      if (state.playing) {
        video.pause()
        dispatch({ type: 'pause' })
      } else {
        await video.play()
        dispatch({ type: 'play' })
      }
    } catch {
      dispatch({ type: 'notice', value: soon })
    }
    return undefined
  }

  function back10() {
    if (!hasSource || !videoRef.current) return showMissing()
    const next = Math.max(0, videoRef.current.currentTime - 10)
    videoRef.current.currentTime = next
    dispatch({ type: 'time', time: next })
    return undefined
  }

  function toggleSubtitles() {
    if (!hasSubtitles) return showMissing()
    dispatch({ type: 'subtitles' })
    return undefined
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (shellRef.current?.requestFullscreen) await shellRef.current.requestFullscreen()
    } catch {
      dispatch({ type: 'notice', value: soon })
    }
  }

  return (
    <div className="space-y-3">
      <div ref={shellRef} className="relative aspect-video w-full overflow-hidden rounded-[3px] bg-ink">
        <video
          ref={videoRef}
          className="h-full w-full object-contain"
          src={lesson.src || undefined}
          playsInline
          preload="metadata"
          aria-label={lesson.title[lang] || lesson.title.uz}
          onTimeUpdate={(event) => {
            const time = event.currentTarget.currentTime
            dispatch({ type: 'time', time })
            onTimeUpdate?.(lesson.id, time)
          }}
          onLoadedMetadata={(event) => dispatch({ type: 'duration', duration: event.currentTarget.duration })}
          onEnded={() => dispatch({ type: 'pause' })}
        >
          {lesson.subtitles?.map((track) => (
            <track key={track.lang} kind="subtitles" srcLang={track.lang} src={track.src} label={track.lang} />
          ))}
        </video>

        {!hasSource && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink px-5 text-center text-ivory">
            <span className="h-12 w-12 rounded-full border-[3px] border-brown" aria-hidden="true" />
            <p className="font-serif text-2xl font-semibold sm:text-3xl">{soon}</p>
            <p className="max-w-md text-[1rem] text-ivory/80">{soonNote}</p>
          </div>
        )}

        {hasSource && state.subtitles && lesson.subtitles?.[0]?.text && (
          <p className="absolute inset-x-4 bottom-4 rounded-[3px] bg-ink/80 px-4 py-2 text-center text-ivory">
            {lesson.subtitles[0].text}
          </p>
        )}

        {hasSource && !state.playing && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-ink/25 text-ivory"
            aria-label={t('Ijro etish', 'Воспроизвести', 'Play')}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-ivory bg-ink/70">
              <span className="ml-1 h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-ivory" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="card flex flex-wrap items-center gap-2 p-3">
        <button type="button" className="btn-dark min-w-[9rem] !px-4" onClick={togglePlay}>
          {state.playing ? t('To‘xtatib turish', 'Пауза', 'Pause') : t('Ijro etish', 'Воспроизвести', 'Play')}
        </button>
        <button type="button" className="btn-line !px-4" onClick={back10}>
          {t('10 soniya orqaga', 'Назад на 10 секунд', '10 seconds back')}
        </button>
        <div className="flex items-center gap-2" role="group" aria-label={t('Tezlik', 'Скорость', 'Speed')}>
          <span className="text-[0.9rem] font-semibold text-clay">{t('Tezlik', 'Скорость', 'Speed')}</span>
          {[0.75, 1].map((value) => (
            <button
              key={value}
              type="button"
              className={state.speed === value ? 'btn-sand min-w-[4.5rem] !px-3' : 'btn-line min-w-[4.5rem] !px-3'}
              aria-pressed={state.speed === value}
              onClick={() => {
                dispatch({ type: 'speed', value })
                if (videoRef.current) videoRef.current.playbackRate = value
              }}
            >
              {value}x
            </button>
          ))}
        </div>
        <button
          type="button"
          className={state.subtitles ? 'btn-sand' : 'btn-line'}
          aria-pressed={state.subtitles}
          onClick={toggleSubtitles}
        >
          {t('Subtitrlar', 'Субтитры', 'Subtitles')}
        </button>
        <button type="button" className="btn-line !px-4" onClick={toggleFullscreen}>
          {state.fullscreen ? t('Oddiy ekranga qaytish', 'Выйти из полного экрана', 'Exit full screen') : t('To‘liq ekran', 'Полный экран', 'Full screen')}
        </button>
        <output className="ml-auto text-[0.95rem] tabular-nums text-clay" aria-live="off">
          {formatTime(state.time)} / {formatTime(state.duration)}
        </output>
      </div>

      <p className="min-h-[1.5rem] text-[0.95rem] font-semibold text-moss" role="status" aria-live="polite">
        {state.notice}
      </p>
      {!hasSource && <p className="text-[0.9rem] text-clay">{t('Video fayli qo‘shilganda ijro etish ishlaydi.', 'Воспроизведение заработает после добавления видео.', 'Playback will work once a video file is added.')}</p>}
    </div>
  )
}
