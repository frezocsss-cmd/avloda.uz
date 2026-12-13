import { Link } from 'react-router-dom'
import { useT } from '../lib/store'
import Reveal from '../components/Reveal'

const digital = [
  ['modules.computer', t => t('Yoqish, sichqoncha, fayllar.', 'Включение, мышь, файлы.', 'Turn on, mouse, files.')],
  ['modules.internet', t => t('Brauzer va qidirish.', 'Браузер и поиск.', 'Browser and searching.')],
  ['modules.email', t => t('Xat yozish va javob berish.', 'Письма и ответы.', 'Write and reply.')],
  ['modules.ai', t => t('AI bilan savol berish.', 'Вопросы к ИИ.', 'Asking AI questions.')],
  ['modules.safety', t => t('Parol va shubhali havolalar.', 'Пароли и подозрительные ссылки.', 'Passwords and suspicious links.')],
]

const life = [
  ['modules.money', t => t('Byudjet, jamg‘arma va narx.', 'Бюджет, сбережения и цена.', 'Budget, savings and pricing.')],
  ['modules.interview', t => t('Suhbatga tayyorgarlik.', 'Подготовка к собеседованию.', 'Interview preparation.')],
  ['modules.business', t => t('Kichik biznes va mijoz.', 'Малый бизнес и клиент.', 'Small business and customers.')],
  ['modules.communication', t => t('Tinglash, muloqot va vaqt.', 'Слушание, общение и время.', 'Listening, communication and time.')],
]

const titles = {
  'modules.computer': t => t('Kompyuter', 'Компьютер', 'Computer'),
  'modules.internet': t => t('Internet', 'Интернет', 'Internet'),
  'modules.email': t => t('Elektron pochta', 'Электронная почта', 'Email'),
  'modules.ai': t => t('Sun‘iy intellekt', 'Искусственный интеллект', 'Artificial intelligence'),
  'modules.safety': t => t('Xavfsizlik', 'Безопасность', 'Safety'),
  'modules.money': t => t('Pul va byudjet', 'Деньги и бюджет', 'Money and budget'),
  'modules.interview': t => t('Suhbat', 'Собеседование', 'Interviews'),
  'modules.business': t => t('Biznes', 'Бизнес', 'Business'),
  'modules.communication': t => t('Muloqot', 'Общение', 'Communication'),
}

function ModuleList({ items, t }) {
  return (
    <ul className="mt-5 grid gap-4 sm:grid-cols-2">
      {items.map(([key, desc], i) => (
        <li key={key} className="card flex flex-col justify-between p-6">
          <div>
            <span className="text-sm font-bold text-umber">0{i + 1}</span>
            <h3 className="mt-1 text-2xl">{titles[key](t)}</h3>
            <p className="mt-2 text-clay">{desc(t)}</p>
          </div>
          <p className="mt-5 text-sm font-semibold text-umber">{t('Tez orada', 'Скоро', 'Coming soon')}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Modules() {
  const t = useT()
  return (
    <div className="wrap py-12 sm:py-16">
      <header className="mb-10 max-w-3xl">
        <p className="kicker">AVLODA</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">{t('Ikki yo‘nalish, bitta platforma', 'Два направления, одна платформа', 'Two directions, one platform')}</h1>
        <p className="mt-4 text-lg text-clay">
          {t('Har bir inson ham o‘rganishi, ham o‘rgatishi mumkin. Yo‘nalishlar yoshga emas, bilimga bog‘liq.', 'Каждый может и учиться, и учить. Направления зависят от знаний, а не от возраста.', 'Everyone can both learn and teach. Paths depend on knowledge, not age.')}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="border border-brown bg-paper p-8 sm:p-10">
          <p className="kicker">{t('Raqamli ko‘nikmalar', 'Цифровые навыки', 'Digital skills')}</p>
          <h2 className="mt-2 text-3xl">{t('Kompyuter va sun‘iy intellekt', 'Компьютер и ИИ', 'Computers and AI')}</h2>
          <p className="mt-4 text-clay">{t('Kompyuter, internet, xavfsizlik va AI bilan ishlash — qisqa qadamlar bilan.', 'Компьютер, интернет, безопасность и ИИ — короткими шагами.', 'Computers, the internet, safety and AI — in short steps.')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/lessons" className="btn-dark">{t('Video darsliklar', 'Видеоуроки', 'Video lessons')}</Link>
            <Link to="/tech" className="btn-line">{t('Matn darslari', 'Текстовые уроки', 'Text lessons')}</Link>
          </div>
        </Reveal>

        <Reveal delay={90} className="dark-zone bg-ink p-8 text-ivory sm:p-10">
          <p className="kicker !text-taupe">{t('Hayot va kasb ko‘nikmalari', 'Жизненные и профессиональные навыки', 'Life and career skills')}</p>
          <h2 className="mt-2 text-3xl">{t('Pul, suhbat, biznes va muloqot', 'Деньги, собеседование, бизнес и общение', 'Money, interviews, business and communication')}</h2>
          <p className="mt-4 text-taupe">{t('Tajriba, mehnat va mustaqil ish haqida bilimlar ikki tomonga oqadi.', 'Опыт, работа и самостоятельный труд — знания идут в обе стороны.', 'Experience, work and self-employment — knowledge flows both ways.')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/lessons" className="btn !border-ivory bg-ivory text-ink hover:bg-taupe">{t('Darslarni ko‘rish', 'Смотреть уроки', 'See lessons')}</Link>
            <Link to="/stories" className="btn !border-ivory text-ivory hover:bg-ivory hover:text-ink">{t('Hikoyalar', 'Истории', 'Stories')}</Link>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <h2 className="text-3xl">{t('Raqamli yo‘nalish bo‘yicha mavzular', 'Темы цифрового направления', 'Digital path topics')}</h2>
        <ModuleList items={digital} t={t} />
      </Reveal>

      <Reveal className="mt-14">
        <h2 className="text-3xl">{t('Hayot va kasb yo‘nalishi bo‘yicha mavzular', 'Темы направления «Жизнь и карьера»', 'Life and career path topics')}</h2>
        <ModuleList items={life} t={t} />
      </Reveal>
    </div>
  )
}
