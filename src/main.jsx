import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import standards from './standards.json';
import './styles.css';

const categories = [
  { label: 'Все стандарты', match: () => true },
  { label: 'Трубы', match: value => /труб|трубопровод|фланц/i.test(value) },
  { label: 'Лист и лента', match: value => /лист|лент|плит|оцинк/i.test(value) },
  { label: 'Сортовой прокат', match: value => /круг|квадрат|полос|шестигран|угол|швеллер|балк|сортов|фасон|калибр/i.test(value) },
  { label: 'Арматура и метизы', match: value => /арматур|метиз|гайк|болт|шпил|сетк|проволок/i.test(value) },
  { label: 'Цветные металлы', match: value => /алюмин|медн|латун|бронз|цветн/i.test(value) },
  { label: 'Марки и сплавы', match: value => /марк|сплав|специальн|стали/i.test(value) },
];

function normalize(value) {
  return String(value || '').toLocaleLowerCase('ru').replace(/[‐‑–—−]/g, '-').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
}

function getStandard() {
  return standards.find(item => item.path === decodeURI(window.location.pathname)) || null;
}

function Home({ openDirectory, internalLink }) {
  return <main className="home-page">
    <div className="home-categories"><a href="https://onmi.kz/catalog/metalloprokat">Металлопрокат</a><a href="https://onmi.kz/catalog/kamni">Камни</a><a href="https://onmi.kz/catalog/kabeli-i-provoda">Кабели и провода</a><a href="https://onmi.kz/catalog/otdelochnyye-materialy">Отделочные материалы</a><a href="/gost" onClick={event => internalLink(event, '/gost')}>Справочник ГОСТов</a></div>
    <section className="home-hero"><div className="home-hero-copy"><h1>Проверенные поставщики<br />на одном экране</h1><p>Открываете товар и сразу видите, у кого дешевле, чей склад ближе и кто отгрузит быстрее.</p><a href="https://onmi.kz/catalog" className="home-red-button">Открыть каталог</a></div><img src="https://onmi.kz/home/hero-mandala-red.png" alt="" /></section>
    <div className="home-dots"><span /><span /><span className="selected" /><span /></div>
    <section className="home-request"><h2>Не тратьте время на поиск поставщиков<br />передайте задачу нам — мы найдем товары и соберем корзину</h2><div className="home-request-grid"><div><span className="home-red-symbol">♡</span><h3>Не хотите собирать корзину сами?</h3><p>Опишите, что ищете, и оставьте номер. Менеджер уточнит детали и подберёт поставщиков или предложит аналоги.</p><a href="https://onmi.kz/" className="home-red-button">Оставить заявку</a></div><div><span className="home-red-symbol">▧</span><h3>Есть спецификация?</h3><p>Загрузите список товаров, файл или фото — мы соберём вам корзину.</p><a href="https://onmi.kz/" className="home-outline-button">Загрузить файл</a></div></div></section>
    <section className="home-gost-promo"><div><span>Полезно для закупки</span><h2>Справочник ГОСТов</h2><p>Найдите стандарт по номеру, посмотрите, какую продукцию он описывает, и перейдите к связанным документам.</p><button className="home-red-button" onClick={openDirectory}>Открыть справочник ГОСТов</button></div><div className="home-gost-number">ГОСТ<br />8732-78</div></section>
    <section className="home-groups"><h2>Категории</h2><div>{[['Металлопрокат','/catalog/metalloprokat'],['Камни','/catalog/kamni'],['Кабели и провода','/catalog/kabeli-i-provoda'],['Отделочные материалы','/catalog/otdelochnyye-materialy']].map(([name,path])=><a href={`https://onmi.kz${path}`} key={name}>{name}<span>›</span></a>)}</div></section>
    <section className="home-steps"><h2>Мы не просто площадка<br />— мы ведём сделку до конца</h2><p>Все сложные процессы: движение средств, организацию логистики, контроль погрузки и весь документооборот берем на себя</p><div><article><strong>01</strong><h3>Выберите товар</h3><p>Сравните предложения поставщиков.</p></article><article><strong>02</strong><h3>Внесите оплату</h3><p>Оформите закупку на площадке.</p></article><article><strong>03</strong><h3>Получите товар</h3><p>Следите за поставкой в одном месте.</p></article></div></section>
    <section className="home-articles"><h2>Не знаете, с чего начать?</h2><a href="https://onmi.kz/blog">Все статьи</a><div><a href="https://onmi.kz/blog/optovaya-zakupka-metalloprokata-osnovy-dlya-novichka">Оптовая закупка металлопроката: основы для новичка</a><a href="https://onmi.kz/blog/armatura-a500s-i-a400-chto-oznachayut-tsifry-i-kak-vybrat">Арматура А500С и А400: что означают цифры и как выбрать</a><a href="/gost" onClick={event => internalLink(event, '/gost')}>Справочник ГОСТов для металлопроката</a></div></section>
  </main>;
}

function App() {
  const [active, setActive] = useState(getStandard);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все стандарты');
  const [type, setType] = useState('Все типы');
  const [visibleCount, setVisibleCount] = useState(18);
  const [isHome, setIsHome] = useState(window.location.pathname === '/');

  useEffect(() => {
    const onPopState = () => { setActive(getStandard()); setIsHome(window.location.pathname === '/'); };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = isHome ? 'ONMI — прямые поставки металлопроката для бизнеса' : active
      ? `${active.designation} — ${active.title} | ONMI`
      : 'Справочник стандартов металлопроката — ONMI';
  }, [active, isHome]);

  const filtered = useMemo(() => {
    const selected = categories.find(item => item.label === category);
    const term = normalize(query);
    return standards.filter(item => {
      const byCategory = selected.match(`${item.category} ${item.title}`);
      const byType = type === 'Все типы' || item.type === type;
      const searchText = normalize(`${item.designation} ${item.title} ${item.category} ${item.grades}`);
      return byCategory && byType && (!term || searchText.includes(term));
    });
  }, [query, category, type]);

  function navigate(path) {
    window.history.pushState({}, '', path);
    setIsHome(path === '/');
    setActive(standards.find(item => item.path === path) || null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function internalLink(event, path) {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(path);
  }

  return (
    <>
      <header className="site-header"><div className="top-bar"><span>⌖ Алматы　 <a href="https://onmi.kz/">Укажите адрес...</a></span><span><a href="https://onmi.kz/blog">Блог</a>　 <a href="https://onmi.kz/about">О компании</a>　 С 9:00 до 18:00　 ☎ +7 (778) 903-30-01　 ✉ info@onmi.kz</span></div><div className="header-inner"><a className="logo" href="/" onClick={event => internalLink(event, '/')} aria-label="ONMI — главная"><img src="https://onmi.kz/images/logo.svg" alt="onmi" /></a><a className="catalog-button" href="https://onmi.kz/catalog">▦　 Каталог</a><div className="header-search">Везде　⌄　 <span>Поиск товаров и поставщиков</span>　⌕</div><a className="register-button" href="https://onmi.kz/?auth=registration">Регистрация</a><a className="login-button" href="https://onmi.kz/?auth=login">Войти</a><a className="cart-button" href="https://onmi.kz/cart">🛒</a></div></header>

      {isHome ? <Home openDirectory={() => navigate('/gost')} internalLink={internalLink} /> : active ? (
        <main className="container detail-page">
          <nav className="breadcrumbs" aria-label="Хлебные крошки"><a href="/gost" onClick={event => internalLink(event, '/gost')}>Справочник стандартов</a><span>/</span><span>{active.designation}</span></nav>
          <div className="detail-layout">
            <article>
              <div className="eyebrow">{active.type} · {active.category}</div>
              <h1>{active.designation}</h1>
              <p className="detail-title">{active.title}</p>
              <div className="draft-note">Данные из рабочего справочника ONMI · статус и сведения о документе ожидают проверки специалистом</div>
              <section className="content-section">
                <h2>О чём этот стандарт</h2>
                <p>{active.description}</p>
              </section>
              <section className="content-section facts">
                <h2>Кратко о документе</h2>
                <dl>
                  <div><dt>Вид продукции</dt><dd>{active.category}</dd></div>
                  <div><dt>Тип документа</dt><dd>{active.type}</dd></div>
                  <div><dt>Марки и классы</dt><dd>{active.grades}</dd></div>
                  <div><dt>Статус в исходной таблице</dt><dd>{active.status}</dd></div>
                </dl>
              </section>
              <section className="content-section">
                <h2>Связанные стандарты</h2>
                <div className="related-list">{String(active.related).split(',').map(name => {
                  const item = standards.find(standard => normalize(standard.designation) === normalize(name));
                  return item ? <a key={name} href={item.path} onClick={event => internalLink(event, item.path)}>{name.trim()}</a> : <span key={name}>{name.trim()}</span>;
                })}</div>
              </section>
            </article>
            <aside className="detail-aside">
              <div className="aside-card"><span className="aside-label">Подбор продукции</span><h2>Ищете металл по {active.designation}?</h2><p>Откройте каталог ONMI и проверьте характеристики и предложения поставщиков.</p><a className="primary-button" href="https://onmi.kz/catalog/metalloprokat">Перейти в каталог</a><div className="aside-foot">В исходной таблице указано товаров: {active.productCount ?? 0}. Число зафиксировано 03.12.2026 и не обновляется автоматически.</div></div>
              <div className="aside-card pale"><span className="aside-label">Для точной закупки</span><p>Сверяйте обозначение и редакцию стандарта с проектной документацией и документами поставщика.</p></div>
            </aside>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero"><div className="container hero-inner"><div className="eyebrow">База знаний ONMI</div><h1>Справочник стандартов<br /><em>металлопроката</em></h1><p>Найдите стандарт по номеру, узнайте, к какой продукции он относится, и изучите связанные документы.</p><div className="search-wrap"><span className="search-icon" aria-hidden="true">⌕</span><input type="search" placeholder="Например, ГОСТ 8732-78 или трубы бесшовные" value={query} onChange={event => { setQuery(event.target.value); setVisibleCount(18); }} aria-label="Поиск стандартов" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Очистить поиск">×</button>}</div><div className="hero-meta">{standards.length} документов в рабочем справочнике · данные требуют проверки специалистом</div></div></section>
          <section className="container directory"><div className="section-heading"><div><div className="eyebrow dark">Навигация по документам</div><h2>Стандарты по видам продукции</h2></div><p>Выберите направление или найдите документ по обозначению.</p></div><div className="category-row" aria-label="Категории">{categories.map(item => <button className={category === item.label ? 'category active' : 'category'} key={item.label} onClick={() => { setCategory(item.label); setVisibleCount(18); }}>{item.label}</button>)}</div><div className="list-toolbar"><strong>Найдено {filtered.length}</strong><label>Тип документа<select value={type} onChange={event => { setType(event.target.value); setVisibleCount(18); }}><option>Все типы</option>{[...new Set(standards.map(item => item.type))].map(value => <option key={value}>{value}</option>)}</select></label></div><div className="standard-list">{filtered.slice(0, visibleCount).map(item => <a className="standard-card" key={item.designation} href={item.path} onClick={event => internalLink(event, item.path)}><div className="standard-main"><span className="standard-code">{item.designation}</span><h3>{item.title}</h3><p>{item.description}</p><div className="standard-tags"><span>{item.category}</span><span>{item.type}</span></div></div><span className="card-chevron" aria-hidden="true">›</span></a>)}</div>{!filtered.length && <div className="empty-state">По запросу ничего не найдено. Попробуйте номер без слова «ГОСТ» или название продукции.</div>}{visibleCount < filtered.length && <button className="more-button" onClick={() => setVisibleCount(count => count + 18)}>Показать ещё</button>}</section>
        </main>
      )}
      <footer className="site-footer"><div className="container footer-inner"><span className="logo">ONMI<span>.</span></span><span>Справочник стандартов металлопроката</span><a href="https://onmi.kz">На сайт ONMI</a></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
