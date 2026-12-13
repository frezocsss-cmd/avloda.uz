// All people below are fictional sample profiles.
const u = (id, name, role, bio, teach, learn) => ({ id, name, role, bio, teach, learn, experience: role, demo: true })
export const SEED_USERS = [
  { ...u('demo', 'Demo foydalanuvchi', 'Talaba', 'AVLODA imkoniyatlarini sinash uchun namunaviy hisob.', ['computer', 'ai'], ['business', 'finance']), email: 'demo@avloda.demo', demoAccount: true },
  u('rustam', 'Rustam Karimov', 'Tadbirkor', 'Kichik nonvoyxonadan boshlab oilaviy biznes yuritgan.', ['business', 'finance'], ['ai', 'computer']),
  u('malika', 'Malika Yusupova', 'Dasturchi', 'Veb-ilovalar yaratadi va yangi boshlovchilarga yordam beradi.', ['computer', 'ai'], ['business']),
  u('gulnora', 'Gulnora Rahimova', 'O‘qituvchi', 'Maktabda matematika darslari bergan.', ['teaching', 'career'], ['computer', 'ai']),
  u('jasur', 'Jasur Aliyev', 'Marketing mutaxassisi', 'Mahalliy bizneslarga mijoz topishda yordam beradi.', ['marketing'], ['finance']),
  u('dilfuza', 'Dilfuza Ergasheva', 'Moliyachi', 'Oilaviy va kichik biznes byudjeti bilan ishlaydi.', ['finance'], ['marketing']),
  u('sardor', 'Sardor Tursunov', 'Talaba', 'Texnologiya va ijtimoiy loyihalarga qiziqadi.', ['ai'], ['career']),
  u('anvar', 'Anvar Sodiqov', 'Duradgor usta', 'Yog‘och o‘ymakorligi ustaxonasida shogird tayyorlaydi.', ['craft'], ['marketing', 'computer']),
]

const m = (id, name, role, years, bio, topics, field) => ({ id, name, role, years, bio, topics, field })
export const MENTORS = [
  m('rustam', 'Rustam Karimov', 'Tadbirkor', 18, 'Nonvoyxona, do‘kon va yetkazib berish xizmatini yo‘lga qo‘ygan. Boshlang‘ich kapital, hamkor tanlash va xatolardan chiqish haqida gapirib beradi.', ['Biznesni boshlash', 'Hamkorlik', 'Narx belgilash'], 'business'),
  m('malika', 'Malika Yusupova', 'Dasturchi muhandis', 7, 'Frontend va backend loyihalarda ishlagan. Kasbni noldan o‘rganish yo‘lini sodda tilda tushuntiradi.', ['Dasturlashni boshlash', 'Portfolio', 'AI vositalari'], 'tech'),
  m('gulnora', 'Gulnora Rahimova', 'O‘qituvchi', 27, 'O‘quv rejasi tuzish, sabr bilan tushuntirish va o‘smirlar bilan ishlash bo‘yicha tajribali.', ['O‘qishni rejalash', 'Kasb tanlash', 'Notiqlik'], 'education'),
  m('jasur', 'Jasur Aliyev', 'Marketing mutaxassisi', 9, 'Instagram va Telegram orqali mahalliy brendlarni tanitish bilan shug‘ullanadi.', ['Ijtimoiy tarmoqlar', 'Brend', 'Mijoz bilan muloqot'], 'marketing'),
  m('dilfuza', 'Dilfuza Ergasheva', 'Moliya mutaxassisi', 14, 'Kichik bizneslarda hisob-kitob va byudjet tuzishni o‘rgatadi.', ['Byudjet', 'Jamg‘arma', 'Biznes hisobi'], 'finance'),
  m('anvar', 'Anvar Sodiqov', 'Duradgor usta', 31, 'Hunarni shogirdga o‘rgatish va ustaxona yuritish haqida maslahat beradi.', ['Hunarmandchilik', 'Ustoz-shogird', 'Sifat nazorati'], 'craft'),
  m('nodira', 'Nodira Hamidova', 'Mahsulot dizayneri', 6, 'Foydalanuvchiga qulay interfeys yaratishni o‘rgatadi.', ['UX asoslari', 'Figma', 'Foydalanuvchi suhbati'], 'tech'),
]
