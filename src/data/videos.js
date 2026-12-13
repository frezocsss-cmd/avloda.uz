// Video lessons stay local. No backend, no API keys, no invented video links.
// Fill `youtubeId` or `src` later — until then the player shows "Video coming soon".
// Two equal directions: anyone can learn or teach in either one.
const L = (id, track, title, summary, steps) => ({
  id,
  track,
  title,
  summary,
  steps,
  youtubeId: '',
  src: '',
  subtitles: [],
})

export const tracks = [
  {
    id: 'digital',
    title: { uz: 'Raqamli ko‘nikmalar', ru: 'Цифровые навыки', en: 'Digital skills' },
    desc: {
      uz: 'Kompyuter, internet va sun‘iy intellekt — hamma uchun.',
      ru: 'Компьютер, интернет и ИИ — для всех.',
      en: 'Computers, the internet and AI — for everyone.',
    },
  },
  {
    id: 'life',
    title: { uz: 'Hayot va kasb ko‘nikmalari', ru: 'Жизненные и профессиональные навыки', en: 'Life and career skills' },
    desc: {
      uz: 'Pul, suhbat, biznes va muloqot.',
      ru: 'Деньги, собеседование, бизнес и общение.',
      en: 'Money, interviews, business and communication.',
    },
  },
]

export const lessons = [
  // —— Digital skills: computer ——
  L('computer-1', 'digital',
    { uz: 'Kompyuterni yoqish', ru: 'Включение компьютера', en: 'Turning on the computer' },
    { uz: 'Kompyuterni xavfsiz yoqish.', ru: 'Безопасное включение компьютера.', en: 'Turn the computer on safely.' },
    [
      { uz: 'Elektr simini va ekranni ulang.', ru: 'Подключите кабель и монитор.', en: 'Plug in the power cable and monitor.' },
      { uz: 'Kompyuter tugmasini bosing.', ru: 'Нажмите кнопку на корпусе.', en: 'Press the power button.' },
      { uz: 'Ekran yorilguncha kuting.', ru: 'Подождите, пока экран включится.', en: 'Wait until the screen lights up.' },
    ]),
  L('computer-2', 'digital',
    { uz: 'Sichqoncha va klaviatura', ru: 'Мышь и клавиатура', en: 'Mouse and keyboard' },
    { uz: "Asosiy boshqarishni o'rganing.", ru: 'Основы управления.', en: 'Learn the basic controls.' },
    [
      { uz: 'Sichqonchani stol ustida sekin harakatlantiring.', ru: 'Медленно двигайте мышь по столу.', en: 'Move the mouse slowly on the desk.' },
      { uz: 'Strelka bilan tugmani tanlang va bosing.', ru: 'Наведите стрелку на кнопку и нажмите.', en: 'Point at a button and click.' },
      { uz: 'Matn yozish uchun klaviaturadan foydalaning.', ru: 'Печатайте текст на клавиатуре.', en: 'Use the keyboard to type.' },
    ]),
  L('computer-3', 'digital',
    { uz: 'Fayllar', ru: 'Файлы', en: 'Files' },
    { uz: 'Faylni saqlash va topish.', ru: 'Сохранить и найти файл.', en: 'Save and find a file.' },
    [
      { uz: 'Fayl ustiga sichqoncha bilan bosing.', ru: 'Нажмите на файл.', en: 'Click the file.' },
      { uz: 'Saqlash tugmasini bosing.', ru: 'Нажмите «Сохранить».', en: 'Press Save.' },
      { uz: 'Faylni papkada toping.', ru: 'Найдите файл в папке.', en: 'Find the file in its folder.' },
    ]),
  L('computer-4', 'digital',
    { uz: 'Brauzer', ru: 'Браузер', en: 'The browser' },
    { uz: 'Internet sahifasini ochish.', ru: 'Открыть веб-страницу.', en: 'Open a web page.' },
    [
      { uz: 'Brauzer belgisini bosing.', ru: 'Нажмите значок браузера.', en: 'Click the browser icon.' },
      { uz: 'Ustuniga manzil yozing.', ru: 'Введите адрес в строку.', en: 'Type an address in the bar.' },
      { uz: 'Enter tugmasini bosing.', ru: 'Нажмите Enter.', en: 'Press Enter.' },
    ]),
  L('computer-5', 'digital',
    { uz: 'Elektron pochta', ru: 'Электронная почта', en: 'Email' },
    { uz: 'Xat yozish va yuborish.', ru: 'Написать и отправить письмо.', en: 'Write and send a letter.' },
    [
      { uz: 'Yangi xat tugmasini bosing.', ru: 'Нажмите «Новое письмо».', en: 'Press New message.' },
      { uz: 'Kimga va mavzuni yozing.', ru: 'Укажите получателя и тему.', en: 'Fill in the recipient and subject.' },
      { uz: 'Yuborish tugmasini bosing.', ru: 'Нажмите «Отправить».', en: 'Press Send.' },
    ]),
  L('computer-6', 'digital',
    { uz: 'Xavfsizlik', ru: 'Безопасность', en: 'Safety' },
    { uz: 'Parol va shubhali havolalar.', ru: 'Пароли и подозрительные ссылки.', en: 'Passwords and suspicious links.' },
    [
      { uz: 'Parolni hech kimga aytmang.', ru: 'Никому не сообщайте пароль.', en: 'Never share your password.' },
      { uz: 'Notanish havolani ochmang.', ru: 'Не открывайте незнакомые ссылки.', en: 'Do not open unknown links.' },
      { uz: "Shubha bo'lsa, sahifani yoping.", ru: 'Если сомневаетесь, закройте страницу.', en: 'If in doubt, close the page.' },
    ]),

  // —— Digital skills: AI ——
  L('ai-1', 'digital',
    { uz: 'AI nima?', ru: 'Что такое ИИ?', en: 'What is AI?' },
    { uz: "Sun'iy intellekt haqida qisqa tushuncha.", ru: 'Кратко об искусственном интеллекте.', en: 'A short introduction to AI.' },
    [
      { uz: 'AI — savollarga javob beradigan dastur.', ru: 'ИИ — программа, отвечающая на вопросы.', en: 'AI is a program that answers questions.' },
      { uz: 'U oddiy tilda tushuntira oladi.', ru: 'Он объясняет простыми словами.', en: 'It explains things in plain language.' },
      { uz: 'Javobni har doim tekshiring.', ru: 'Всегда проверяйте ответ.', en: 'Always check the answer.' },
    ]),
  L('ai-2', 'digital',
    { uz: 'Savol berish', ru: 'Как задать вопрос', en: 'Asking a question' },
    { uz: 'Aniq va tushunarli savol yozish.', ru: 'Пишите чёткий вопрос.', en: 'Write a clear question.' },
    [
      { uz: 'Nima kerakligini yozing.', ru: 'Напишите, что вам нужно.', en: 'Write what you need.' },
      { uz: "Qisqa va aniq so'zlar bilan yozing.", ru: 'Используйте короткие слова.', en: 'Use short, clear words.' },
      { uz: "Tushunmovchilik bo'lsa, yana so'rang.", ru: 'Если не понятно, спросите ещё раз.', en: 'Ask again if it is unclear.' },
    ]),
  L('ai-3', 'digital',
    { uz: 'Xat yozish', ru: 'Написать письмо', en: 'Writing a letter' },
    { uz: 'AI bilan xat matnini tayyorlash.', ru: 'Подготовить письмо с ИИ.', en: 'Draft a letter with AI.' },
    [
      { uz: 'Kimga yozayotganingizni ayting.', ru: 'Скажите, кому вы пишете.', en: 'Say who you are writing to.' },
      { uz: 'Xat maqsadini yozing.', ru: 'Напишите цель письма.', en: 'Write the purpose of the letter.' },
      { uz: "Matnni o'zingiz tekshirib tahrirlang.", ru: 'Проверьте и отредактируйте текст.', en: 'Check and edit the text.' },
    ]),
  L('ai-4', 'digital',
    { uz: 'Tarjima qilish', ru: 'Перевод', en: 'Translating' },
    { uz: "Matnni boshqa tilga o'girish.", ru: 'Перевести текст на другой язык.', en: 'Translate text into another language.' },
    [
      { uz: 'Matnni alohida yozing.', ru: 'Напишите текст отдельно.', en: 'Write the text separately.' },
      { uz: 'Qaysi til kerakligini ayting.', ru: 'Укажите нужный язык.', en: 'Say which language you need.' },
      { uz: 'Tarjimani solishtirib tekshiring.', ru: 'Сверьте перевод.', en: 'Compare and check the translation.' },
    ]),
  L('ai-5', 'digital',
    { uz: 'Ovoz bilan kiritish', ru: 'Голосовой ввод', en: 'Voice input' },
    { uz: "Yozish o'rniga gapirish.", ru: 'Говорить вместо печати.', en: 'Speak instead of typing.' },
    [
      { uz: 'Mikrofon tugmasini bosing.', ru: 'Нажмите кнопку микрофона.', en: 'Press the microphone button.' },
      { uz: 'Sekin va aniq gapiring.', ru: 'Говорите медленно и чётко.', en: 'Speak slowly and clearly.' },
      { uz: 'Yozilgan matnni tekshiring.', ru: 'Проверьте записанный текст.', en: 'Check the written text.' },
    ]),
  L('ai-6', 'digital',
    { uz: 'Xatolarni topish', ru: 'Поиск ошибок', en: 'Spotting mistakes' },
    { uz: 'AI javobidagi xatolarni sezish.', ru: 'Замечать ошибки в ответе ИИ.', en: 'Spot mistakes in an AI answer.' },
    [
      { uz: 'Sana va ismlarni tekshiring.', ru: 'Проверьте даты и имена.', en: 'Check dates and names.' },
      { uz: 'Javob savolga mosmi?', ru: 'Ответ соответствует вопросу?', en: 'Does the answer match the question?' },
      { uz: "Ishonchingiz bo'lmasa, boshqa manba ko'ring.", ru: 'Если сомневаетесь, поищите другой источник.', en: 'If unsure, check another source.' },
    ]),

  // —— Life and career skills ——
  L('life-1', 'life',
    { uz: 'Oilaviy byudjet', ru: 'Семейный бюджет', en: 'Family budget' },
    { uz: 'Pulni to‘rt qismga ajratish.', ru: 'Разделите деньги на четыре части.', en: 'Split your money into four parts.' },
    [
      { uz: 'Daromadni yozing.', ru: 'Запишите доход.', en: 'Write down your income.' },
      { uz: 'Majburiy to‘lovlar, oziq-ovqat, jamg‘arma va erkin xarajat uchun ajrating.', ru: 'Разделите на обязательные платежи, еду, сбережения и свободные расходы.', en: 'Split it into bills, food, savings and free spending.' },
      { uz: 'Jamg‘armani birinchi ajrating.', ru: 'Сначала отложите сбережения.', en: 'Save first, spend what is left.' },
    ]),
  L('life-2', 'life',
    { uz: 'Suhbatga tayyorgarlik', ru: 'Подготовка к собеседованию', en: 'Interview preparation' },
    { uz: 'Suhbat oldidan oddiy reja tuzing.', ru: 'Простой план перед собеседованием.', en: 'A simple plan before an interview.' },
    [
      { uz: 'Kompaniya haqida uchta fakt yozing.', ru: 'Запишите три факта о компании.', en: 'Write three facts about the company.' },
      { uz: 'O‘zingiz haqingizda ikkita aniq misol tayyorlang.', ru: 'Подготовьте два примера из своего опыта.', en: 'Prepare two concrete examples from your experience.' },
      { uz: 'Ularga bitta savol yozing.', ru: 'Заготовьте один вопрос к ним.', en: 'Prepare one question to ask them.' },
    ]),
  L('life-3', 'life',
    { uz: 'Kichik biznesni boshlash', ru: 'Как начать маленький бизнес', en: 'Starting a small business' },
    { uz: 'Kichik sinov bilan boshlang.', ru: 'Начните с небольшого пробного шага.', en: 'Start with a small test.' },
    [
      { uz: 'Bozorning bitta ehtiyojini tanlang.', ru: 'Выберите одну потребность рынка.', en: 'Pick one real need in your market.' },
      { uz: 'Eng kichik sinov versiyasini tayyorlang.', ru: 'Подготовьте самую маленькую пробную версию.', en: 'Prepare the smallest test version.' },
      { uz: 'Birinchi mijozdan fikr so‘rang.', ru: 'Спросите первого клиента о впечатлении.', en: 'Ask your first customer for feedback.' },
    ]),
  L('life-4', 'life',
    { uz: 'Muloqot va tinglash', ru: 'Общение и умение слушать', en: 'Communication and listening' },
    { uz: 'Yaxshi muloqot — tinglashdan boshlanadi.', ru: 'Хорошее общение начинается со слушания.', en: 'Good communication starts with listening.' },
    [
      { uz: 'Gapirishdan oldin savol bering.', ru: 'Задайте вопрос, прежде чем говорить.', en: 'Ask a question before you answer.' },
      { uz: 'Tinglaganda javob tayyorlamang.', ru: 'Не готовьте ответ, пока слушаете.', en: "Don't plan your reply while listening." },
      { uz: 'Tushunganingizni qisqacha takrorlang.', ru: 'Кратко повторите, что услышали.', en: 'Repeat briefly what you heard.' },
    ]),
  L('life-5', 'life',
    { uz: 'Narx belgilash', ru: 'Как назначить цену', en: 'Pricing your work' },
    { uz: 'Xarajat va foydani hisobga oling.', ru: 'Учитывайте затраты и пользу.', en: 'Consider your costs and the value.' },
    [
      { uz: 'Xarajatlaringizni hisoblang.', ru: 'Посчитайте свои затраты.', en: 'Count your costs.' },
      { uz: 'Mijoz qanday foyda olishini yozing.', ru: 'Запишите пользу для клиента.', en: 'Write the value for the customer.' },
      { uz: 'Narxni sinab, qayta ko‘rib chiqing.', ru: 'Попробуйте цену и пересмотрите её.', en: 'Test your price and review it.' },
    ]),
  L('life-6', 'life',
    { uz: 'Vaqtni rejalashtirish', ru: 'Планирование времени', en: 'Managing your time' },
    { uz: 'Kunning uchta muhim ishiga e’tibor qarating.', ru: 'Сосредоточьтесь на трёх главных делах дня.', en: 'Focus on three important tasks a day.' },
    [
      { uz: 'Kun uchun uchta muhim ish yozing.', ru: 'Запишите три главных дела на день.', en: 'Write three important tasks for the day.' },
      { uz: 'Eng muhimini birinchi bajaring.', ru: 'Сначала сделайте самое важное.', en: 'Do the most important one first.' },
      { uz: 'Kunning oxirida natijani tekshiring.', ru: 'Вечером проверьте результат.', en: 'Check the result at the end of the day.' },
    ]),
  L('life-7', 'life',
    { uz: 'Kasb yo‘lini tanlash', ru: 'Выбор профессии', en: 'Choosing a career path' },
    { uz: 'O‘zingizga mos ishni topish.', ru: 'Найти работу, которая вам подходит.', en: 'Find work that fits you.' },
    [
      { uz: 'Sizga yoqadigan uchta ishni yozing.', ru: 'Запишите три работы, которые вам нравятся.', en: 'Write three jobs you are interested in.' },
      { uz: 'Har biri uchun kerakli ko‘nikmani yozing.', ru: 'Запишите нужный навык для каждого.', en: 'Write the skill needed for each one.' },
      { uz: 'Bitta ko‘nikmani sinab ko‘ring.', ru: 'Попробуйте освоить один навык.', en: 'Try learning one of those skills.' },
    ]),
  L('life-8', 'life',
    { uz: 'Kelishuv va muzokara', ru: 'Договорённости и переговоры', en: 'Negotiation' },
    { uz: 'Ikki tomon uchun ham maqbul yechim topish.', ru: 'Найти решение, подходящее обеим сторонам.', en: 'Find a solution that works for both sides.' },
    [
      { uz: 'Nima kerakligini aniq yozing.', ru: 'Чётко запишите, что вам нужно.', en: 'Write clearly what you need.' },
      { uz: 'Qarshi tomondan nimani xohlashini so‘rang.', ru: 'Спросите, чего хочет другая сторона.', en: 'Ask what the other side wants.' },
      { uz: 'Kelishuvni qisqacha yozib qo‘ying.', ru: 'Кратко запишите договорённость.', en: 'Write down the agreement briefly.' },
    ]),
  L('life-9', 'life',
    { uz: 'Taqdimot qilish', ru: 'Как делать презентацию', en: 'Presenting your work' },
    { uz: 'Fikrni qisqa va tushunarli yetkazish.', ru: 'Коротко и ясно донести мысль.', en: 'Share an idea clearly and briefly.' },
    [
      { uz: 'Uchta asosiy fikrni tanlang.', ru: 'Выберите три главные мысли.', en: 'Pick three main points.' },
      { uz: 'Har bir fikr uchun bitta misol toping.', ru: 'Найдите по одному примеру к каждой.', en: 'Find one example for each point.' },
      { uz: 'Oxirida nimani so‘rashingizni ayting.', ru: 'В конце скажите, о чём вы просите.', en: 'End by saying what you are asking for.' },
    ]),
  L('life-10', 'life',
    { uz: 'Mijoz bilan ishlash', ru: 'Работа с клиентом', en: 'Working with customers' },
    { uz: 'Savol berish va va’daga amal qilish.', ru: 'Задавать вопросы и выполнять обещания.', en: 'Ask questions and keep your promises.' },
    [
      { uz: 'Mijozning ehtiyojini so‘rang.', ru: 'Спросите о потребности клиента.', en: 'Ask about the customer’s need.' },
      { uz: 'Qancha vaqt kerakligini aniq ayting.', ru: 'Назовите реальный срок.', en: 'Give a realistic timeframe.' },
      { uz: 'Keyinroq xabar qilib turishga va’da bering.', ru: 'Пообещайте сообщить о прогрессе.', en: 'Promise to give an update.' },
    ]),
  L('life-11', 'life',
    { uz: 'Jamoada ishlash', ru: 'Работа в команде', en: 'Working in a team' },
    { uz: 'Vazifani bo‘lishish va hurmat bilan gaplashish.', ru: 'Делить задачи и говорить уважительно.', en: 'Share tasks and speak respectfully.' },
    [
      { uz: 'Har kimning vazifasini yozing.', ru: 'Запишите задачу каждого.', en: 'Write down each person’s task.' },
      { uz: 'Sana va natijani kelishib oling.', ru: 'Согласуйте срок и результат.', en: 'Agree on the deadline and result.' },
      { uz: 'Muammo bo‘lsa, darhol ayting.', ru: 'О проблеме сообщите сразу.', en: 'Raise a problem right away.' },
    ]),
  L('life-12', 'life',
    { uz: 'Yangi boshlovchiga yo‘l ko‘rsatish', ru: 'Наставничество новичку', en: 'Guiding a beginner' },
    { uz: 'Bilgini oddiy qadamlarga bo‘lib o‘rgatish.', ru: 'Объяснять знания простыми шагами.', en: 'Teach knowledge in simple steps.' },
    [
      { uz: 'Avval qaysi qadam muhimligini ayting.', ru: 'Сначала скажите, какой шаг главный.', en: 'Say which step matters first.' },
      { uz: 'O‘zingiz ko‘rsatib, keyin sinab ko‘ring.', ru: 'Покажите сами, затем дайте попробовать.', en: 'Show it yourself, then let them try.' },
      { uz: 'Xato qilsa, tinch tushuntiring.', ru: 'Если ошибся, объясните спокойно.', en: 'If they make a mistake, explain calmly.' },
    ]),
]

export function getLesson(id) {
  return lessons.find((lesson) => lesson.id === id) || lessons[0]
}

export function getNextLesson(id) {
  const index = lessons.findIndex((lesson) => lesson.id === id)
  return index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null
}
