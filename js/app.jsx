/* ритуал — компоненты сайта
   Данные (услуги и каталог) — в js/data.js (window.SERVICES, window.PRODUCT_CATEGORIES) */

const services = window.SERVICES;
const productCategories = window.PRODUCT_CATEGORIES;


/* ============================== Header ============================== */
const NAV_LINKS = [
  { href: "#services", label: "Услуги" },
  { href: "#catalog", label: "Каталог" },
  { href: "#location", label: "Контакты" },
  { href: "#callback", label: "Заявка" }];


function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  // lock body scroll while the mobile menu is open
  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {document.body.style.overflow = "";};
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand__mark">Р</span>
          <span className="brand__name">Ритуал</span>
        </a>
        <nav className="nav">
          {NAV_LINKS.map((l) =>
          <a href={l.href} key={l.href}>{l.label}</a>
          )}
        </nav>
        <div className="header-phone">
          <span className="header-phone__label">Круглосуточно</span>
          <div className="header-phone__nums">
            <a href="tel:+79283311941" className="header-phone__num">+7 928 331-19-41</a>
            <span className="header-phone__sep"></span>
            <a href="tel:+79184448945" className="header-phone__num">+7 918 444-89-45</a>
          </div>
        </div>
        <a href="tel:+79283311941" className="header-call" aria-label="Позвонить">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
        <button
          className={"burger" + (menuOpen ? " is-open" : "")}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}>
          <span></span>
          <span></span>
        </button>
      </div>

      {ReactDOM.createPortal(
        // the blurred sticky header is a containing block for fixed children,
        // so the menu is portaled to body to cover the viewport
        <div className={"mobile-menu" + (menuOpen ? " is-open" : "")}>
          <nav className="mobile-menu__nav">
            {NAV_LINKS.map((l, i) =>
            <a href={l.href} key={l.href} onClick={() => setMenuOpen(false)}>
              <span className="mobile-menu__num">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
            )}
          </nav>
          <div className="mobile-menu__foot">
            <span className="mobile-menu__label">Круглосуточно</span>
            <a href="tel:+79283311941">+7 928 331-19-41</a>
            <a href="tel:+79184448945">+7 918 444-89-45</a>
            <p className="mobile-menu__addr">г. Геленджик, ул. Островского, 67 А</p>
          </div>
        </div>,
        document.body)}
    </header>);

}

/* ============================== Hero ============================== */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero__grid">
          <div>
            <div className="hero__pre">Геленджик · более 20 лет рядом</div>
            <h1 className="hero__title">
              Достойное<br />
              <em>прощание</em><br />
              с близкими.
            </h1>
            <p className="hero__lede">
              Ритуальный магазин «Ритуал» в Геленджике более 20 лет помогает семьям
              организовать похороны и проводить близких с уважением и заботой. Полный спектр
              услуг, изготовление памятников, ритуальные принадлежности.
            </p>
            <div className="hero__cta">
              <a href="tel:+79283311941" className="btn btn--primary">
                Позвонить <span className="btn__arrow">→</span>
              </a>
              <a href="#services" className="btn">
                Все услуги
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__visual-inner"></div>
            <div className="hero__visual-crest">
              <div className="crest">
                <div className="crest__line"></div>
                <div className="crest__diamond"></div>
                <div className="crest__label">in memoriam</div>
                <div className="crest__diamond"></div>
                <div className="crest__line"></div>
              </div>
            </div>
            <div className="hero__visual-label">
              <span>{"// ритуальный магазин"}</span>
              <span>20+ ЛЕТ</span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============================== Services ============================== */
function ServiceIcon({ kind }) {
  const common = {
    width: 56, height: 56, viewBox: "0 0 56 56",
    fill: "none", stroke: "currentColor", strokeWidth: 1.3,
    strokeLinecap: "round", strokeLinejoin: "round"
  };
  if (kind === "funeral") {
    // candle / flame of remembrance
    return (
      <svg {...common}>
        <path d="M28 8 C31 13 34 15 34 19 a6 6 0 0 1 -12 0 c0 -4 3 -6 6 -11 Z" />
        <line x1="20" y1="30" x2="36" y2="30" />
        <path d="M22 30 L22 46 L34 46 L34 30" />
        <line x1="28" y1="34" x2="28" y2="46" />
      </svg>);

  }
  if (kind === "transport") {
    // hearse / van silhouette
    return (
      <svg {...common}>
        <path d="M6 36 L6 24 L30 24 L40 30 L50 30 L50 36" />
        <line x1="6" y1="36" x2="13" y2="36" />
        <line x1="23" y1="36" x2="41" y2="36" />
        <line x1="50" y1="36" x2="50" y2="36" />
        <circle cx="18" cy="38" r="4" />
        <circle cx="46" cy="38" r="4" />
        <line x1="16" y1="24" x2="16" y2="30" />
        <line x1="9" y1="30" x2="30" y2="30" />
      </svg>);

  }
  if (kind === "documents") {
    // document with seal
    return (
      <svg {...common}>
        <path d="M16 8 L34 8 L42 16 L42 48 L16 48 Z" />
        <path d="M34 8 L34 16 L42 16" />
        <line x1="21" y1="24" x2="37" y2="24" />
        <line x1="21" y1="30" x2="37" y2="30" />
        <circle cx="34" cy="40" r="5" />
        <path d="M34 45 L31 51 L34 49 L37 51 Z" />
      </svg>);

  }
  // monument
  return (
    <svg {...common}>
      <path d="M18 50 L18 22 C18 14 38 14 38 22 L38 50" />
      <line x1="12" y1="50" x2="44" y2="50" />
      <circle cx="28" cy="26" r="4" />
      <line x1="23" y1="36" x2="33" y2="36" />
      <line x1="25" y1="41" x2="31" y2="41" />
    </svg>);

}

function ServiceTile({ svc }) {
  return (
    <article className="svc-tile">
      <div className="svc-tile__top">
        <span className="svc-tile__icon"><ServiceIcon kind={svc.icon} /></span>
        <span className="svc-tile__num">{svc.num}</span>
      </div>
      <h3 className="svc-tile__title">{svc.title}</h3>
      <p className="svc-tile__body">{svc.body}</p>
      {svc.tags && svc.tags.length > 0 &&
      <div className="svc-tile__tags">
        {svc.tags.map((t, i) =>
        <span className="svc-tile__tag" key={i}>{t}</span>
        )}
      </div>
      }
    </article>);

}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="eyebrow">02 — что мы делаем</div>
        <h2 className="section-title">Услуги ритуального магазина</h2>
        <p className="section-lede">
          Сопровождаем семью на каждом этапе — от организации прощания
          до изготовления памятника. Помогаем достойно, тактично и без спешки.
        </p>
        <div className="svc-tiles">
          {services.map((svc, i) =>
          <ServiceTile key={i} svc={svc} />
          )}
        </div>
      </div>
    </section>);

}

/* ============================== Products ============================== */
function ProductIcon({ kind }) {
  // simple, abstract glyphs — silhouettes only
  if (kind === "wreaths") {
    return (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="60" cy="60" r="38" />
        <circle cx="60" cy="60" r="28" strokeDasharray="2 4" />
        <path d="M60 22 L56 32 L64 32 Z" fill="currentColor" />
      </svg>);

  }
  if (kind === "coffins") {
    return (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M40 28 L80 28 L88 50 L88 78 L80 100 L40 100 L32 78 L32 50 Z" />
        <line x1="60" y1="48" x2="60" y2="80" />
        <line x1="50" y1="64" x2="70" y2="64" />
      </svg>);

  }
  // baskets
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M28 56 L92 56 L82 96 L38 96 Z" />
      <path d="M36 56 C36 36 84 36 84 56" />
      <line x1="44" y1="64" x2="42" y2="92" />
      <line x1="60" y1="64" x2="60" y2="92" />
      <line x1="76" y1="64" x2="78" y2="92" />
    </svg>);

}

function Products() {
  const [active, setActive] = React.useState(0);
  const cat = productCategories[active];
  return (
    <section className="section" id="catalog">
      <div className="container">
        <div className="eyebrow">03 — каталог</div>
        <h2 className="section-title">Ритуальные принадлежности</h2>
        <p className="section-lede">
          В нашем магазине в Геленджике — венки, гробы, корзины и аксессуары.
          Всё в наличии.
        </p>

        <div className="products-tabs">
          {productCategories.map((c, i) =>
          <button
            key={c.id}
            className={"products-tab" + (active === i ? " is-active" : "")}
            onClick={() => setActive(i)}>
            
              {c.label}
              <span className="products-tab__count">/ {String(c.items.length).padStart(2, "0")}</span>
            </button>
          )}
        </div>

        <div className="products-grid">
          {cat.items.map((p, i) =>
          <article className="product" key={i}>
              <div className="product__img">
                <div className="product__img-bg"></div>
                <div className="product__img-icon">
                  <ProductIcon kind={cat.id} />
                </div>
                <span className="product__img-tag">{cat.tag} · {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="product__body">
                <h3 className="product__name">{p.name}</h3>
                <p className="product__desc">{p.desc}</p>
                <div className="product__foot">
                  <span className="product__price">
                    <span className="product__price-from">от</span>{p.price} ₽
                  </span>
                  <a href="#callback" className="product__more">Подробнее →</a>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============================== Location ============================== */
const ADDRESS_QUERY = "Геленджик, улица Островского, 67А";
const YANDEX_URL = "https://yandex.ru/maps/?text=" + encodeURIComponent(ADDRESS_QUERY);
const GIS_URL = "https://2gis.ru/gelendzhik/search/" + encodeURIComponent("Островского 67А");
const MAP_EMBED =
  "https://yandex.ru/map-widget/v1/?mode=search&text=" +
  encodeURIComponent(ADDRESS_QUERY) + "&z=17";

function InteractiveMap() {
  return (
    <div className="map-block">
      <div className="map-embed">
        <div className="map-embed__fallback" aria-hidden="true">
          <div className="map-embed__fallback-pin"></div>
          <span className="map-embed__fallback-addr">ул. Островского, 67 А</span>
          <span className="map-embed__fallback-hint">Геленджик · карта загружается</span>
        </div>
        <iframe
          src={MAP_EMBED}
          title="Карта: ул. Островского, 67 А, Геленджик"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div className="map-actions">
        <span className="map-actions__addr">
          <span className="map-actions__pin"></span>
          ул. Островского, 67 А
        </span>
        <div className="map-actions__btns">
          <a href={YANDEX_URL} target="_blank" rel="noopener noreferrer" className="map-actions__btn">
            Маршрут в Яндекс.Картах →
          </a>
          <a href={GIS_URL} target="_blank" rel="noopener noreferrer" className="map-actions__btn map-actions__btn--alt">
            Открыть в 2ГИС →
          </a>
        </div>
      </div>
    </div>);

}

function Location() {
  return (
    <section className="section" id="location">
      <div className="container">
        <div className="eyebrow">04 — как нас найти</div>
        <h2 className="section-title">Магазин в Геленджике</h2>
        <p className="section-lede">
          Заходите в наш магазин в Геленджике или получите консультацию по телефону.
          Работаем круглосуточно, без выходных.
        </p>

        <div className="location">
          <InteractiveMap />
          <div className="location-info">
            <div className="info-row">
              <div className="info-row__label">Адрес</div>
              <div>
                <div className="info-row__value">г. Геленджик,<br />ул. Островского, д. 67 А</div>
                <div className="info-row__sub">Краснодарский край, 353460</div>
              </div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Телефон</div>
              <div>
                <a href="tel:+79283311941" className="info-row__value info-row__value--link">+7 928 331-19-41</a>
                <a href="tel:+79184448945" className="info-row__value info-row__value--link">+7 918 444-89-45</a>
                <div className="info-row__sub">Звонок круглосуточный</div>
              </div>
            </div>
            <div className="info-row">
              <div className="info-row__label">Часы работы</div>
              <div>
                <div className="info-row__value">Ежедневно, круглосуточно</div>
                <div className="info-row__sub">Магазин: 8:15 – 17:15 · консультация по звонку 24/7</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============================== Footer ============================== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand">Ритуал</div>
            <p className="footer__tag">
              Ритуальный магазин в Геленджике. Помощь семьям в самое тяжёлое время —
              достойно, тактично и профессионально, более 20 лет.
            </p>
          </div>
          <div className="footer__col">
            <h4>Связаться</h4>
            <a href="tel:+79283311941">+7 928 331-19-41</a>
            <a href="tel:+79184448945">+7 918 444-89-45</a>
            <a href="mailto:help@ritual-gel.ru">help@ritual-gel.ru</a>
          </div>
          <div className="footer__col">
            <h4>Адрес</h4>
            <p>г. Геленджик,<br />ул. Островского, 67 А</p>
          </div>
        </div>
        <div className="footer__legal">
          <span>© 2026 Ритуальный магазин «Ритуал»</span>
        </div>
      </div>
    </footer>);

}

/* ============================== Callback form ============================== */
// Чтобы заявки приходили в Telegram:
// 1. Напишите @BotFather в Telegram, команда /newbot, придумайте имя —
//    получите токен вида 123456789:AAxx... и вставьте его ниже.
// 2. Откройте чат со своим новым ботом и нажмите «Запустить» (отправьте /start).
// 3. Узнайте свой chat_id: откройте в браузере
//    https://api.telegram.org/bot<ТОКЕН>/getUpdates
//    и найдите там "chat":{"id":123456789 — это ваш chat_id, вставьте его ниже.
// Пока значения пустые — форма работает в демо-режиме (просто показывает подтверждение).
const TELEGRAM_BOT_TOKEN = "";
const TELEGRAM_CHAT_ID = "";

function Callback() {
  const [status, setStatus] = React.useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = React.useState({});

  function validate(form) {
    const next = {};
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if (name.length < 2) next.name = "Укажите имя";
    // простая проверка: хотя бы 10 цифр
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Укажите корректный телефон";
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      // демо-режим — имитируем отправку
      setTimeout(() => setStatus("done"), 700);
      return;
    }

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();
    const text =
      "Новая заявка с сайта «Ритуал»\n" +
      "Имя: " + name + "\n" +
      "Телефон: " + phone +
      (message ? "\nКомментарий: " + message : "");

    try {
      const res = await fetch(
        "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: text })
        }
      );
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.ok ? "done" : "error");
    } catch (err) {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <section className="section section--callback" id="callback">
        <div className="container">
          <div className="callback">
            <div className="callback__done">
              <div className="callback__done-mark">✓</div>
              <h2 className="callback__done-title">Заявка принята</h2>
              <p className="callback__done-text">
                Спасибо. Мы перезвоним вам в ближайшее время. Если вопрос срочный —
                позвоните нам сами, мы на связи круглосуточно.
              </p>
              <a href="tel:+79283311941" className="btn btn--primary">+7 928 331-19-41</a>
            </div>
          </div>
        </div>
      </section>);

  }

  return (
    <section className="section section--callback" id="callback">
      <div className="container">
        <div className="callback">
          <div className="callback__intro">
            <div className="eyebrow">05 — обратная связь</div>
            <h2 className="section-title">Заказать звонок</h2>
            <p className="section-lede">
              Оставьте имя и телефон — перезвоним, поможем разобраться и подскажем,
              что делать дальше. Без навязывания, тактично.
            </p>
          </div>

          <form className="callback__form" onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span className="field__label">Как к вам обращаться</span>
              <input
                className={"field__input" + (errors.name ? " is-error" : "")}
                type="text" name="name" placeholder="Имя" autoComplete="name" />
              {errors.name && <span className="field__error">{errors.name}</span>}
            </label>
            <label className="field">
              <span className="field__label">Телефон для связи</span>
              <input
                className={"field__input" + (errors.phone ? " is-error" : "")}
                type="tel" name="phone" placeholder="+7 ___ ___ __ __" autoComplete="tel" />
              {errors.phone && <span className="field__error">{errors.phone}</span>}
            </label>
            <label className="field field--wide">
              <span className="field__label">Комментарий <span className="field__opt">(необязательно)</span></span>
              <textarea
                className="field__input field__textarea"
                name="message" rows="3" placeholder="Коротко опишите ситуацию"></textarea>
            </label>
            <div className="callback__submit">
              <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
                {status === "sending" ? "Отправляем…" : "Отправить заявку"}
                {status !== "sending" && <span className="btn__arrow">→</span>}
              </button>
              {status === "error" &&
              <span className="callback__err">
                Не удалось отправить. Позвоните нам: +7 928 331-19-41
              </span>}
              <p className="callback__note">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>);

}

/* ============================== App ============================== */
function App() {
  return (
    <React.Fragment>
      <Header />
      <Hero />
      <Services />
      <Products />
      <Location />
      <Callback />
      <Footer />
    </React.Fragment>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

// hide the loading screen once the app has mounted
requestAnimationFrame(() => {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.classList.add("is-hidden");
    setTimeout(() => loader.remove(), 600);
  }
});