# Ритуал — сайт ритуального магазина в Геленджике

Одностраничный сайт ритуального магазина «Ритуал»: услуги, каталог
принадлежностей, контакты и интерактивная карта. Тёмная сдержанная
эстетика, адаптивная вёрстка под телефоны, планшеты и десктоп.

🔗 **Сайт:** [ritual-gel.ru](https://ritual-gel.ru) (хостинг — Yandex Cloud
Object Storage + CDN, HTTPS-сертификат Let's Encrypt с автопродлением)

---

## ✨ Возможности

- **Адаптивная вёрстка** для телефонов, планшетов и компьютеров
- **Мобильная шапка** с кнопкой звонка рядом с кнопкой меню
- **Каталог** с фотографиями товаров целиком. В нём 13 венков и 5 позиций во вкладке «Гробы»
- **Галерея фото- и металлокерамики**, которая раскрывается в разделе услуг
- **«Внутри магазина»** с фотографиями торгового зала и ссылкой «Как нас найти»
- **Контакты** со встроенной Яндекс Картой и ссылками на Яндекс Карты и 2ГИС
- **Микроанимации** — появление карточек при смене вкладки, hover-эффекты
  в шапке, кнопках и карточках, плавный скролл по якорям
- **Страница загрузки** и **страница ошибки 404** в едином стиле
- **SEO** — статический контент для роботов в `index.html`, разметка
  JSON-LD (FuneralHome), `robots.txt`, `sitemap.xml`, favicon
- **Доступность** — `noscript`-фолбэк, `aria`-метки, поддержка `prefers-reduced-motion`

## 🛠 Технологии

- HTML5, CSS3 (Grid, Flexbox, custom properties, media queries, keyframes)
- React 18 (UMD) + JSX, транспиляция в браузере через Babel Standalone
- Шрифты: Cormorant Garamond, Manrope, JetBrains Mono — локально
  (WOFF2 в `assets/fonts/`, без обращений к Google Fonts)
- Для опубликованной версии сборка не требуется. JSX загружается по HTTP и компилируется в браузере

## 📁 Структура проекта

```
ritual/
├── index.html        # главная страница (+ экран загрузки, SEO-статика, JSON-LD)
├── 404.html          # страница ошибки
├── css/
│   └── styles.css    # все стили
├── js/
│   ├── app.jsx       # React-компоненты
│   └── data.js       # данные услуг и каталога
├── assets/           # favicon, шрифты (fonts/), медиафайлы
├── robots.txt        # правила для поисковых роботов
├── sitemap.xml       # карта сайта
├── vite-version/     # та же страница со сборкой Vite (см. её README)
├── README.md
├── .gitignore
└── LICENSE
```

На `ritual-gel.ru` опубликована корневая версия. В `vite-version/` находится
отдельный вариант со сборкой через Vite.

## 🚀 Запуск локально

Так как JSX компилируется в браузере, проект нужно открывать через
локальный сервер (не двойным кликом по файлу — иначе браузер заблокирует
загрузку `app.jsx`).

```bash
# вариант 1 — Python 3
python -m http.server 8000

# вариант 2 — Node.js
npx serve

# затем откройте http://localhost:8000
```

## ☁️ Деплой

Корневые файлы сайта публикуются в бакете `ritual-gelendzhik` в Yandex Object
Storage. Главная страница — `index.html`, страница ошибки — `404.html`.
Домен `ritual-gel.ru` обслуживается через Cloud CDN.

1. Загрузите изменённые стили, скрипты, данные и фотографии, сохраняя их пути в бакете.
2. Обновите параметр `v` в `index.html` для каждого изменённого файла среди
   `css/styles.css`, `js/app.jsx` и `js/data.js`. Например, используйте первые 8
   символов хэша содержимого из `git hash-object --no-filters -- js/data.js`.
3. Загрузите `index.html` последним. Затем откройте сайт заново и проверьте
   каталог на телефоне. Сейчас в нём две вкладки с фотографиями.

Для загрузки файлов используйте настроенный профиль Yandex Cloud CLI.

```bash
yc storage s3api put-object --bucket ritual-gelendzhik --key css/styles.css --body css/styles.css --content-type "text/css; charset=utf-8" --cache-control "no-cache"
yc storage s3api put-object --bucket ritual-gelendzhik --key js/data.js --body js/data.js --content-type "text/javascript; charset=utf-8" --cache-control "no-cache"
yc storage s3api put-object --bucket ritual-gelendzhik --key js/app.jsx --body js/app.jsx --content-type "text/javascript; charset=utf-8" --cache-control "no-cache"
yc storage s3api put-object --bucket ritual-gelendzhik --key index.html --body index.html --content-type "text/html; charset=utf-8" --cache-control "no-cache"
```

## 📞 Контакты магазина

- Телефон: +7 928 331-19-41, +7 918 444-89-45 (круглосуточно)
- Адрес: г. Геленджик, ул. Островского, 67 А
- Магазин: 8:15 – 17:15, консультация по звонку 24/7

## 📄 Лицензия

[MIT](LICENSE) — используйте свободно.
