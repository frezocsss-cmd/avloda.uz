import { useStore, useT } from '../lib/store'

// One settings panel, used in the header dropdown and in the mobile menu.
export default function Settings({ compact = false }) {
  const { lang, setLang, textScale, increaseText, decreaseText, animations, setAnimations, simpleView, setSimpleView } = useStore()
  const t = useT()

  return (
    <div className={compact ? 'space-y-4' : 'w-[min(88vw,21rem)] p-4'}>
      <fieldset>
        <legend className="mb-2 font-semibold">{t('Til', 'Язык', 'Language')}</legend>
        <div className="grid grid-cols-3 gap-2">
          {['uz', 'ru', 'en'].map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              className={`min-h-[48px] rounded-[3px] border border-taupe text-sm font-bold ${
                lang === code ? 'bg-ink text-ivory' : 'bg-paper hover:border-ink'
              }`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold">{t('Matn hajmi', 'Размер текста', 'Text size')}</legend>
        <div className="flex items-center gap-2">
          <button type="button" className="btn-line min-w-[4.5rem] !px-3" onClick={decreaseText} aria-label={t('Matnni kichiklashtirish', 'Уменьшить текст', 'Make text smaller')}>
            A−
          </button>
          <output className="min-w-[3.5rem] text-center text-sm tabular-nums" aria-live="polite">
            {Math.round(textScale * 100)}%
          </output>
          <button type="button" className="btn-line min-w-[4.5rem] !px-3" onClick={increaseText} aria-label={t('Matnni kattalashtirish', 'Увеличить текст', 'Make text bigger')}>
            A+
          </button>
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-3 border-t border-taupe pt-4">
        <span className="font-semibold">{t('Animatsiyalar', 'Анимации', 'Animations')}</span>
        <button
          type="button"
          disabled={simpleView}
          aria-pressed={animations && !simpleView}
          onClick={() => setAnimations(!animations)}
          className={animations && !simpleView ? 'btn-dark min-w-[6rem] !min-h-[44px] !px-3' : 'btn-line min-w-[6rem] !min-h-[44px] !px-3'}
        >
          {animations && !simpleView ? t('Yoqilgan', 'Вкл.', 'On') : t("O'chirilgan", 'Выкл.', 'Off')}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-taupe pt-4">
        <div className="min-w-0">
          <span className="font-semibold">{t('Oddiy ko‘rinish', 'Простой вид', 'Simple view')}</span>
          <p className="mt-0.5 text-xs text-clay">
            {t('Kattaroq matn, kamroq harakat. Ixtiyoriy.', 'Крупнее текст, меньше анимации. Необязательно.', 'Bigger text, fewer animations. Optional.')}
          </p>
        </div>
        <button
          type="button"
          data-testid="simple-view"
          aria-label={t('Oddiy ko‘rinishni yoqish yoki o‘chirish', 'Включить или выключить простой вид', 'Toggle simple view')}
          aria-pressed={simpleView}
          onClick={() => setSimpleView(!simpleView)}
          className={simpleView ? 'btn-dark min-w-[6rem] !min-h-[44px] !px-3' : 'btn-line min-w-[6rem] !min-h-[44px] !px-3'}
        >
          {simpleView ? t('Yoqilgan', 'Вкл.', 'On') : t("O'chirilgan", 'Выкл.', 'Off')}
        </button>
      </div>
    </div>
  )
}
