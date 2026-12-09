const projects = [
  {
    id: 'first-site',
    title: 'Мой первый сайт',
    description: 'Мой первый персональный сайт. Эта страница стала основой для нового портфолио.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI Coding'],
    learned: 'Создавать сайт с помощью ИИ, менять его оформление, проверять мобильную версию и публиковать сайт на GitHub Pages.',
    contribution: 'Изменил описание о себе и цвет акцента, добавил карточку про мобильные игры и сделал кнопку перехода к проектам кликабельной.',
    image: { src: 'materials/screenshots/01-first-site.png', alt: 'Главный экран первой версии персонального сайта с именем и кнопкой проектов' },
    links: [{ label: 'Открыть сайт', href: 'https://flintyyy262.github.io/my-first-site/' }]
  },
  {
    id: 'browser-game',
    title: 'Браузерная игра',
    description: 'Игра запускается прямо в браузере. Игровая логика написана на JavaScript с помощью функций и событий.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    learned: 'Понял, из чего состоит простая браузерная игра и как в её коде работают переменные и функции.',
    contribution: 'Сбалансировал гравитацию и скорость, изменил оформление игры и добавил звук при нажатии пробела.',
    image: { src: 'materials/screenshots/02-browser-game.png', alt: 'Игровое поле с птицей и зелёными препятствиями' },
    links: [{ label: 'Играть', href: 'https://flintyyy262.github.io/browser_game' }]
  },
  {
    id: 'habit-rpg',
    title: 'Habit RPG',
    description: 'Приложение для работы с привычками. Состояние и данные хранятся в браузере.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'JSON', 'localStorage'],
    learned: 'Хранить состояние приложения в браузере и показывать количество выполненных привычек и прогресс.',
    contribution: 'Поменял название и его цвет, добавил счётчик выполненных привычек и отображение прогресса.',
    image: { src: 'materials/screenshots/03-habit-rpg.png', alt: 'Список привычек и панель прогресса Habit RPG' },
    links: [{ label: 'Открыть Habit RPG', href: 'https://flintyyy262.github.io/habbit_tracker' }]
  },
  {
    id: 'smart-tracker',
    title: 'Telegram Smart Tracker + Tasks',
    description: 'Трекер привычек и задач с веб-страницей и Telegram-ботом. Оба интерфейса используют одну Google Таблицу.',
    technologies: ['Google Apps Script', 'Google Sheets', 'HTML', 'CSS', 'JavaScript', 'Telegram Bot API'],
    learned: 'Публиковать сайт из Apps Script и подключать Telegram-бота через webhook. Понял, как сайт и бот читают данные одной таблицы.',
    contribution: 'Настроил Google Таблицу, опубликовал сайт и подключил Telegram-бота. Исправил ошибку с файлом Index и проверил синхронизацию в обе стороны.',
    image: { src: 'materials/screenshots/04-smart-tracker.png', alt: 'Форма добавления, список и раздел статистики веб-версии Smart Tracker' },
    extraImage: { src: 'materials/screenshots/04-smart-tracker-telegram.png', alt: 'Ответы Telegram-бота Smart Tracker до и после отметки привычки' },
    links: [
      { label: 'Открыть трекер', href: 'https://script.google.com/macros/s/AKfycbx6hqA3c7Hq4gkvZbAmehkBqjNnOsnyHeO9UnOvTheMWA3l7uRFtiyeN3ALssymv0Y/exec' },
      { label: 'Страница проекта и код', href: 'https://flintyyy262.github.io/telegram_bot/' }
    ],
    run: 'Создай Google Таблицу, открой Apps Script, вставь Code.gs и создай HTML-файл Index. Запусти setupProject, опубликуй Web App и добавь TELEGRAM_TOKEN и WEB_APP_URL в Script Properties. Запусти setTelegramWebhook. Настройка выполняется в Google Apps Script.'
  },
  {
    id: 'moviematch',
    title: 'MovieMatch',
    description: 'Приложение на Streamlit получает данные о фильмах через TMDB API. Запросы передают параметры и обрабатывают ошибки API.',
    technologies: ['Python', 'requests', 'Streamlit', 'TMDB API', 'JSON', 'python-dotenv'],
    learned: 'Передавать фильтры Streamlit в GET-запрос и находить в JSON рейтинг, который выводится в карточке. В отдельном эксперименте разобрался, как оценить ошибку прогноза сборов с помощью MAE.',
    contribution: 'Настроил и проверил подключение к TMDB, выбрал настроение «Хочу детектив», добавил оригинальное название фильма в карточку и предложил фильтр по конечному году.',
    image: { src: 'materials/screenshots/05-moviematch.png', alt: 'Форма выбора настроения и подборка фильмов в MovieMatch' },
    links: [],
    run: 'Открой терминал в локальной папке MovieMatch. Выполни python -m pip install -r requirements.txt. Задай свой TMDB_TOKEN в локальном окружении и выполни python -m streamlit run app.py.'
  }
];

