import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Laptop, Lightbulb, Sparkles, Users, Video } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'
import { IdeaCard, StoryCard } from '../components/Cards.jsx'
import { Mark } from '../components/Logo.jsx'
import Reveal from '../components/Reveal'

const HERO_PHOTO = null

function HeroArt() {
  const t = useT()
  const voice = (who, text, cls) => (
    <figure className={`relative max-w-[86%] bg-paper p-5 ${cls}`}>
      <blockquote className="font-serif text-lg italic leading-snug sm:text-xl">{text}</blockquote>
      <figcaption className="mt-3 text-xs font-semibold text-clay">{who} · demo</figcaption>
    </figure>
  )
  if (HERO_PHOTO) return <img src={HERO_PHOTO} alt="" className="aspect-[4/5] w-full object-cover" />
  return (
    <div className="relative flex min-h-[460px] flex-col justify-between gap-10 overflow-hidden rounded-t-[999px] bg-moss p-5 pt-28 sm:p-8 sm:pt-32">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((n) => <circle key={`a${n}`} cx="140" cy="260" r={50 + n * 34} fill="none" stroke="#EDE5D5" strokeOpacity=".14" />)}
        {[0, 1, 2, 3, 4, 5].map((n) => <circle key={`b${n}`} cx="270" cy="260" r={50 + n * 34} fill="none" stroke="#A58B68" strokeOpacity=".35" />)}
      </svg>
      <div className="absolute left-1/2 top-9 -translate-x-1/2"><Mark size={64} dark /></div>
      {voice(t('Rustam aka, tadbirkor', 'Рустам-ака, предприниматель', 'Rustam, entrepreneur'), t('“Avval mijozni tingla, keyin mahsulot qil.”', '«Сначала выслушай клиента, потом делай продукт».', '“Listen to the customer first, then build.”'), 'self-start')}
      {voice(t('Malika, dasturchi', 'Малика, разработчик', 'Malika, developer'), t('“Keling, shu so‘rovni telefonda birga tuzamiz.”', '«Давайте вместе сделаем этот опрос в телефоне».', '“Let’s build that survey on your phone together.”'), 'self-end')}
    </div>
  )
}

export default function Home() {
  const { stories, ideas, user } = useStore()
  const t = useT()
  const join = user ? '/dashboard' : '/register'

  const modules = [
    ['/stories', BookOpen, 'AVLODA Stories', t('Hayot va kasb tajribasi, xatolar va ulardan chiqqan saboqlar kutubxonasi.', 'Библиотека жизненного и профессионального опыта, ошибок и уроков.', 'A library of life and work experience, mistakes and lessons.')],
    ['/tech', Laptop, 'AVLODA Tech', t('AI, kompyuter va internet xavfsizligi bo‘yicha sodda darslar.', 'Простые уроки об ИИ, компьютере и безопасности в интернете.', 'Plain lessons on AI, computers and internet safety.')],
    ['/ideas', Lightbulb, 'AVLODA Ideas', t('Muammo va yechimni yozing, jamoa fikrini oling.', 'Опишите проблему и решение, получите отзывы.', 'Describe a problem and a solution, get feedback.')],
    ['/mentors', Users, 'AVLODA Mentor', t('Tajribasi sizga kerak bo‘lgan ustozni toping.', 'Найдите наставника с нужным вам опытом.', 'Find a mentor with the experience you need.')],
    ['/ai', Sparkles, 'AVLODA AI', t('Hikoyani qisqartiradi, saboqlarni ajratadi, savol tuzishga yordam beradi. Hozircha demo.', 'Кратко пересказывает, выделяет уроки, помогает с вопросами. Пока демо.', 'Summarises, extracts lessons, helps with questions. Demo for now.')],
  ]

  const problems = [
    [t('Tajriba yozilmay qoladi', 'Опыт не записывают', 'Experience goes unrecorded'), t('Qimmatli hayotiy saboqlar ko‘pincha suhbatda qolib ketadi.', 'Ценные уроки часто остаются только в разговорах.', 'Valuable lessons often stay in conversations.')],
    [t('Yoshlarga amaliy tajriba kerak', 'Молодым нужен реальный опыт', 'Young people need real-world experience'), t('Darslik har doim ham haqiqiy vaziyatni o‘rgatmaydi.', 'Учебник не всегда учит реальным ситуациям.', 'Textbooks don’t always teach real situations.')],
    [t('Ko‘plar texnologiyani tushunmoqchi', 'Многие хотят освоить технологии', 'Many want to understand technology'), t('Tajribali odamlarga sabrli va sodda tushuntirish kerak.', 'Опытным людям нужны простые и терпеливые объяснения.', 'Experienced people want patient, plain explanations.')],
    [t('Uchrashadigan joy yo‘q', 'Нет места для обмена', 'No structured place to meet'), t('Avlodlar bir-biridan o‘rganadigan tartibli muhit kam.', 'Мало среды, где поколения учатся друг у друга.', 'Generations rarely have a structured way to learn from each other.')],
  ]

  const paths = [
    {
      label: t('Hayot va kasb tajribasi', 'Жизненный и профессиональный опыт', 'Life and work experience'),
      text: t('Pul, suhbatlar, biznes, muloqot va ko‘p yillik mehnat saboqlari.', 'Деньги, собеседования, бизнес, общение и опыт многих лет.', 'Money, interviews, business, communication and years of practice.'),
      to: '/stories',
      action: t('Hikoyalarni o‘qish', 'Читать истории', 'Read stories'),
      light: true,
    },
    {
      label: t('Raqamli ko‘nikmalar', 'Цифровые навыки', 'Digital skills'),
      text: t('Kompyuter, internet, sun‘iy intellekt va yangi vositalar.', 'Компьютер, интернет, ИИ и новые инструменты.', 'Computers, the internet, AI and new tools.'),
      to: '/tech',
      action: t('Texnologiyani o‘rganish', 'Изучить технологии', 'Explore technology'),
      light: false,
    },
  ]

  const comfort = [
    t('Katta va aniq matn hamda tugmalar', 'Крупный и понятный текст и кнопки', 'Large, clear text and buttons'),
    t('Tilni tanlash: UZ, RU, EN', 'Языки: UZ, RU, EN', 'Languages: UZ, RU, EN'),
    t('Matnni o‘qib berish va ovoz boshqaruvi', 'Чтение вслух и голосовое управление', 'Read aloud and voice controls'),
    t('Oddiy ko‘rinish — ixtiyoriy sozlama', 'Простой вид — необязательная настройка', 'Simple view is an optional setting'),
  ]

  const steps = [
    t('AVLODA’ga qo‘shiling yoki mehmon sifatida boshlang', 'Присоединитесь или начните как гость', 'Join AVLODA or start as a guest'),
    t('Bilimingizni ulashing yoki yangi dars oling', 'Поделитесь знаниями или пройдите урок', 'Share what you know or take a lesson'),
    t('Yangi qarashlarni kashf eting', 'Откройте новые взгляды', 'Discover new perspectives'),
    t('Kelajakni birga quring', 'Стройте будущее', 'Build the future'),
  ]

  const head = (title, to, label) => (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <Link to={to} className="link inline-flex min-h-[44px] items-center">{label}</Link>
    </div>
  )

  return (
    <div>
      <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
        <Reveal className="min-w-0">
          <p className="kicker">AVLODA · {t('Bilim ikki tomonga oqadi', 'Знания идут в обе стороны', 'Knowledge flows both ways')}</p>
          <h1 className="mt-4 text-[44px] leading-[1.05] sm:text-7xl">
            {t('Every generation has something to teach.', 'У каждого поколения есть чему поучиться.', 'Every generation has something to teach.')}
          </h1>
          <p className="mt-7 max-w-xl text-lg text-clay">
            {t('Har bir insonning o‘z tajribasi, o‘z tarixi va boshqalarga bera oladigan bilimi bor. Bu yerda siz ham o‘rganasiz, ham o‘rgatasiz.', 'У каждого есть свой опыт, своя история и знания, которыми можно поделиться. Здесь вы и учитесь, и учите.', 'Everyone has experience, a story and knowledge to give. Here you learn and teach in equal measure.')}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/lessons" className="btn-dark">
              {t('Men o‘rganmoqchiman', 'Я хочу учиться', 'I want to learn')} <ArrowRight size={18} />
            </Link>
            <Link to="/create" className="btn-sand">
              {t('Men ulashmoqchiman', 'Я хочу поделиться', 'I want to share')} <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-4 text-sm text-clay">
            {t('Ikkala yo‘l ham hamma uchun ochiq — yosh va tajriba ahamiyatga ega emas.', 'Оба пути открыты для всех — возраст и опыт не имеют значения.', 'Both paths are open to everyone — age and background do not matter.')}
          </p>
        </Reveal>
        <HeroArt />
      </section>

      <section className="border-y border-taupe bg-paper">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">{t('Bilim yo‘qolib ketmasligi kerak.', 'Знания не должны теряться.', 'Knowledge should never be lost.')}</h2>
            <p className="mt-6 max-w-md text-lg text-clay">
              {t('AVLODA tajribani yozib qoldirish, topish va bir-biriga o‘rgatish uchun yagona joy.', 'AVLODA — единое место, где опыт записывают, находят и передают.', 'AVLODA is one place to record, find and pass on experience.')}
            </p>
          </Reveal>
          <ul>
            {problems.map(([a, b], i) => (
              <Reveal as="li" key={a} delay={i * 60} className="border-t border-taupe py-5">
                <p className="font-serif text-xl">{a}</p>
                <p className="mt-1 text-clay">{b}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20">
        <Reveal>
          <h2 className="text-center text-4xl sm:text-5xl">{t('Biz bir-birimizdan o‘rganamiz.', 'Мы учимся друг у друга.', 'We learn from each other.')}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-clay">
            {t('Yoshlar texnologiya va AI ni, tajribali odamlar esa ish va hayot saboqlarini o‘rgatishi mumkin. Ammo har bir inson ikkisini ham qila oladi.', 'Молодые могут учить технологиям и ИИ, опытные — работе и жизни. Но каждый может и то, и другое.', 'Younger people can teach tech and AI; experienced people teach work and life. Everyone can do both.')}
          </p>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.label} delay={i * 90} className={`p-8 sm:p-12 ${p.light ? 'border border-brown bg-paper' : 'dark-zone bg-ink text-ivory'}`}>
              <h3 className="text-3xl">{p.label}</h3>
              <p className={`mt-4 font-serif text-xl italic ${p.light ? 'text-umber' : 'text-taupe'}`}>{p.text}</p>
              <Link to={p.to} className={`link mt-6 inline-flex min-h-[44px] items-center ${p.light ? '' : '!text-ivory'}`}>{p.action} <ArrowRight size={16} className="ml-2" /></Link>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-clay">
          {t('Bu rollar qat’iy emas: har bir inson ham ustoz, ham o‘rganuvchi bo‘la oladi.', 'Это не жёсткие роли: каждый может быть и учителем, и учеником.', 'These are not fixed roles: anyone can both teach and learn.')}
        </p>
      </section>

      <section className="wrap pb-20">
        <Reveal className="card flex flex-wrap items-center justify-between gap-4 border-brown p-6 depth sm:p-8">
          <div className="min-w-0">
            <p className="kicker inline-flex items-center gap-2"><Video size={18} /> AVLODA</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">{t('Video darsliklar', 'Видеоуроки', 'Video lessons')}</h2>
            <p className="mt-2 max-w-xl text-clay">
              {t('Kompyuter, AI, pul va suhbat — hamma uchun qisqa darslar.', 'Компьютер, ИИ, деньги и собеседование — короткие уроки для всех.', 'Computers, AI, money and interviews — short lessons for everyone.')}
            </p>
          </div>
          <Link to="/lessons" className="btn-dark">{t('Darslarni ko‘rish', 'Смотреть уроки', 'See lessons')}</Link>
        </Reveal>
      </section>

      <section className="wrap pb-20">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl">{t('Bitta ekotizim, besh yo‘nalish', 'Одна экосистема, пять направлений', 'One ecosystem, five parts')}</h2>
        </Reveal>
        <div className="mt-8 grid gap-px overflow-hidden border border-taupe bg-taupe md:grid-cols-6">
          {modules.map(([to, Icon, name, text], n) => (
            <Link key={to} to={to} className={`group bg-paper p-7 transition-colors hover:bg-ivory ${n < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <Icon strokeWidth={1.4} size={30} className="text-umber" />
              <h3 className="mt-8 text-2xl group-hover:underline">{name}</h3>
              <p className="mt-2 text-clay">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-taupe bg-paper">
        <div className="wrap py-16">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">{t('Hamma uchun qulay', 'Удобно для всех', 'Comfortable for everyone')}</h2>
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comfort.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 60} className="card p-5 font-semibold">{item}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20">
        <Reveal>{head(t('So‘nggi hikoyalar', 'Свежие истории', 'Stories'), '/stories', t('Barcha hikoyalar', 'Все истории', 'All stories'))}</Reveal>
        <div className="grid gap-10 md:grid-cols-3">
          {['uch-xato', 'yigirma-yil', 'yosh-chegarasi'].map((id) => stories.find((s) => s.id === id)).filter(Boolean).map((s) => <StoryCard key={s.id} story={s} />)}
        </div>
      </section>

      <section className="wrap pb-20">
        <Reveal>{head(t('Jamoadan g‘oyalar', 'Идеи сообщества', 'Community ideas'), '/ideas', t('Barcha g‘oyalar', 'Все идеи', 'All ideas'))}</Reveal>
        <div className="grid gap-5 md:grid-cols-3">{ideas.slice(0, 3).map((i) => <IdeaCard key={i.id} idea={i} />)}</div>
      </section>

      <section className="border-t border-taupe">
        <div className="wrap py-20">
          <h2 className="text-3xl sm:text-4xl">{t('Qanday ishlaydi', 'Как это работает', 'How it works')}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, n) => (
              <Reveal as="li" key={s} delay={n * 70} className="border-t-2 border-ink pt-4">
                <span className="font-serif text-5xl text-brown">{n + 1}</span>
                <p className="mt-3 text-lg font-semibold">{s}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark-zone border-b border-ivory/20 bg-ink text-center text-ivory">
        <div className="wrap py-24">
          <h2 className="text-4xl sm:text-6xl">{t('Sizning tajribangiz muhim.', 'Ваш опыт важен.', 'Your experience matters.')}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-taupe">
            {t('Bugungi bilimingiz ertaga kimningdir imkoniyatiga aylanishi mumkin.', 'Ваши знания сегодня могут стать чьей-то возможностью завтра.', 'Your knowledge today may become someone’s opportunity tomorrow.')}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/create" className="btn !border-ivory bg-ivory text-ink hover:bg-taupe">{t('Bilimimni ulashish', 'Поделиться знанием', 'Share what I know')}</Link>
            <Link to={join} className="btn !border-ivory text-ivory hover:bg-ivory hover:text-ink">{t('AVLODA safiga qo‘shiling', 'Стать частью AVLODA', 'Become part of AVLODA')}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
