const i = (id, author, category, title, problem, solution, date, likes, comments = []) => ({ id, author, category, title, problem, solution, date, likes, comments })
export const SEED_IDEAS = [
  i('mahalla-ustoz', 'sardor', 'social', 'Mahalla ustozlik soati', 'Katta avlod vakillari telefondan foydalanishda qiynaladi, yoshlar esa hayotiy maslahatga muhtoj.', 'Haftada bir soat mahalla kutubxonasida juftlik bo‘lib uchrashish: biri raqamli ko‘nikma, ikkinchisi kasb tajribasini o‘rgatadi.', '2026-12-05', 46, [{ by: 'gulnora', text: 'Maktabimiz xonasini ham taklif qilsa bo‘ladi.', date: '2026-12-06' }]),
  i('hunar-video', 'anvar', 'education', 'Ustalar videoarxivi', 'Hunar sirlari ko‘pincha yozib qoldirilmaydi va yo‘qoladi.', 'Har bir usta bilan qisqa videodarslar yozib, o‘zbek tilida kutubxona qilish.', '2026-11-27', 58),
  i('dehqon-bot', 'malika', 'tech', 'Dehqonlar uchun sug‘orish eslatmasi', 'Issiqxonada sug‘orish vaqti ko‘pincha xotiraga tayanadi.', 'Telegram bot ob-havo va ekin turiga qarab eslatma yuboradi.', '2026-11-18', 34),
  i('chiqindi', 'sardor', 'everyday', 'Ko‘p qavatli uylarda saralash burchagi', 'Qog‘oz va plastik aralash tashlanadi.', 'Har bir kirish yo‘lagiga belgili qutilar va oylik topshirish jadvali.', '2026-10-30', 21),
  i('bozor-katalog', 'jasur', 'business', 'Bozor sotuvchilari uchun raqamli katalog', 'Xaridor kerakli mahsulot qaysi rastada ekanini bilmaydi.', 'QR kod orqali ochiladigan oddiy katalog va narx ro‘yxati.', '2026-11-09', 29),
  i('ovozli', 'gulnora', 'innovation', 'O‘zbekcha ovozli yo‘riqnoma', 'Matnli ko‘rsatmalar ko‘plar uchun murakkab.', 'Davlat va bank xizmatlari qadamlarini ovoz bilan tushuntiradigan yordamchi.', '2026-12-01', 67),
  i('kasb-kuni', 'dilfuza', 'education', 'O‘quvchilar uchun “Bir kun ish joyida”', 'O‘smirlar kasbni nomidangina biladi.', 'Mutaxassislar oyiga bir marta o‘quvchini ish kunini kuzatishga taklif qiladi.', '2026-09-25', 38),
  i('dori-eslatma', 'malika', 'everyday', 'Oila uchun umumiy eslatmalar taqvimi', 'Kommunal to‘lov va muhim sanalar unutiladi.', 'Katta harflar va ovozli eslatmaga ega umumiy oilaviy taqvim.', '2026-10-12', 25),
  i('kichik-grant', 'rustam', 'business', 'Mahalla mikro-homiylik kuni', 'Yaxshi g‘oyasi bor yoshlar birinchi mijoz va maslahat topolmaydi.', 'Oyda bir marta tadbirkorlar g‘oyalarni tinglab, joy, asbob yoki maslahat taklif qiladi.', '2026-12-10', 33),
]
