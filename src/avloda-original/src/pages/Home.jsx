import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Laptop, Lightbulb, Sparkles, Users } from 'lucide-react'
import { useStore, useT } from '../lib/store.jsx'
import { IdeaCard, StoryCard } from '../components/Cards.jsx'
import { Mark } from '../components/Logo.jsx'

// Put a licensed photo here (data URI or imported file) to replace the artwork.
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
        {[0, 1, 2, 3, 4, 5].map((n) => <circle key={n} cx="140" cy="260" r={50 + n * 34} fill="none" stroke="#EDE5D5" strokeOpacity=".14" />)}
        {[0, 1, 2, 3, 4, 5].map((n) => <circle key={n} cx="270" cy="260" r={50 + n * 34} fill="none" stroke="#A58B68" strokeOpacity=".35" />)}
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
  const steps = [
    t('AVLODA’ga qo‘shiling', 'Присоединитесь к AVLODA', 'Join AVLODA'),
    t('Bilimingizni ulashing', 'Поделитесь знаниями', 'Share your knowledge'),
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
        <div className="fade min-w-0">
          <h1 className="text-[44px] leading-[1.05] sm:text-7xl">{t('Every generation has something to teach.', 'У каждого поколения есть чему поучиться.', 'Every generation has something to teach.')}</h1>
          <p className="mt-7 max-w-xl text-lg text-clay">{t('Har bir insonning o‘z tajribasi, o‘z tarixi va boshqalarga bera oladigan bilimi bor. AVLODA orqali bu bilimlarni kelajak bilan bog‘lang.', 'У каждого есть свой опыт, своя история и знания, которыми можно поделиться. Свяжите их с будущим через AVLODA.', 'Everyone has experience, a story and knowledge to give. Connect it with the future through AVLODA.')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={join} className="btn-dark">{t('AVLODA’ga qo‘shilish', 'Присоединиться', 'Join AVLODA')} <ArrowRight size={18} /></Link>
            <Link to="/stories" className="btn-line">{t('Hikoyalarni o‘qish', 'Читать истории', 'Explore stories')}</Link>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="border-y border-taupe bg-paper">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">{t('Bilim yo‘qolib ketmasligi kerak.', 'Знания не должны теряться.', 'Knowledge should never be lost.')}</h2>
            <p className="mt-6 max-w-md text-lg text-clay">{t('AVLODA tajribani yozib qoldirish, topish va bir-biriga o‘rgatish uchun yagona joy.', 'AVLODA — единое место, где опыт записывают, находят и передают.', 'AVLODA is one place to record, find and pass on experience.')}</p>
          </div>
          <ul>
            {problems.map(([a, b]) => <li key={a} className="border-t border-taupe py-5"><p className="font-serif text-xl">{a}</p><p className="mt-1 text-clay">{b}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap py-20">
        <h2 className="text-center text-4xl sm:text-5xl">{t('Biz bir-birimizdan o‘rganamiz.', 'Мы учимся друг у друга.', 'We learn from each other.')}</h2>
        <div className="mt-12 grid md:grid-cols-2">
          <div className="border border-brown bg-paper p-8 sm:p-12">
            <h3 className="text-3xl">{t('Katta avlod', 'Старшее поколение', 'Older generation')}</h3>
            <p className="mt-4 font-serif text-xl italic text-umber">{t('Tajriba, donolik, kasbiy bilim, hayot saboqlari.', 'Опыт, мудрость, профессиональные знания, уроки жизни.', 'Experience, wisdom, professional knowledge, life lessons.')}</p>
          </div>
          <div className="dark-zone bg-ink p-8 text-ivory sm:p-12">
            <h3 className="text-3xl">{t('Yosh avlod', 'Молодое поколение', 'Younger generation')}</h3>
            <p className="mt-4 font-serif text-xl italic text-taupe">{t('Texnologiya, AI, innovatsiya, raqamli ko‘nikma, yangicha qarash.', 'Технологии, ИИ, инновации, цифровые навыки, свежий взгляд.', 'Technology, AI, innovation, digital skills, fresh perspectives.')}</p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-clay">{t('Bu rollar qat’iy emas: har bir inson ham ustoz, ham o‘rganuvchi bo‘la oladi.', 'Это не жёсткие роли: каждый может быть и учителем, и учеником.', 'These are not fixed roles: anyone can both teach and learn.')}</p>
      </section>

      <section className="wrap pb-20">
        <h2 className="mb-10 text-3xl sm:text-4xl">{t('Bitta ekotizim, besh yo‘nalish', 'Одна экосистема, пять направлений', 'One ecosystem, five parts')}</h2>
        <div className="grid gap-px overflow-hidden border border-taupe bg-taupe md:grid-cols-6">
          {modules.map(([to, Icon, name, text], n) => (
            <Link key={to} to={to} className={`group bg-paper p-7 transition-colors hover:bg-ivory ${n < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <Icon strokeWidth={1.4} size={30} className="text-umber" />
              <h3 className="mt-8 text-2xl group-hover:underline">{name}</h3>
              <p className="mt-2 text-clay">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pb-20">
        {head(t('So‘nggi hikoyalar', 'Свежие истории', 'Stories'), '/stories', t('Barcha hikoyalar', 'Все истории', 'All stories'))}
        <div className="grid gap-10 md:grid-cols-3">
          {['uch-xato', 'yigirma-yil', 'yosh-chegarasi'].map((id) => stories.find((s) => s.id === id)).filter(Boolean).map((s) => <StoryCard key={s.id} story={s} />)}
        </div>
      </section>

      <section className="wrap pb-20">
        {head(t('Jamoadan g‘oyalar', 'Идеи сообщества', 'Community ideas'), '/ideas', t('Barcha g‘oyalar', 'Все идеи', 'All ideas'))}
        <div className="grid gap-5 md:grid-cols-3">{ideas.slice(0, 3).map((i) => <IdeaCard key={i.id} idea={i} />)}</div>
      </section>

      <section className="border-t border-taupe">
        <div className="wrap py-20">
          <h2 className="mb-10 text-3xl sm:text-4xl">{t('Qanday ishlaydi', 'Как это работает', 'How it works')}</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, n) => <li key={s} className="border-t-2 border-ink pt-4"><span className="font-serif text-5xl text-brown">{n + 1}</span><p className="mt-3 text-lg font-semibold">{s}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="dark-zone border-b border-ivory/20 bg-ink text-center text-ivory">
        <div className="wrap py-24">
          <h2 className="text-4xl sm:text-6xl">{t('Sizning tajribangiz muhim.', 'Ваш опыт важен.', 'Your experience matters.')}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-taupe">{t('Bugungi bilimingiz ertaga kimningdir imkoniyatiga aylanishi mumkin.', 'Ваши знания сегодня могут стать чьей-то возможностью завтра.', 'Your knowledge today may become someone’s opportunity tomorrow.')}</p>
          <Link to={user ? '/create' : '/register'} className="btn mt-9 !border-ivory bg-ivory text-ink hover:bg-taupe">{t('AVLODA safiga qo‘shiling', 'Стать частью AVLODA', 'Become part of AVLODA')}</Link>
        </div>
      </section>
    </div>
  )
}
