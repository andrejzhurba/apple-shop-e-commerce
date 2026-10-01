import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft, ArrowRight, BadgeCheck, BatteryCharging, Camera, Check, ChevronDown,
  ChevronRight, CircleUserRound, Clock3, Headphones, Heart,
  Laptop, Menu, MessageCircle, Minus, PackageCheck, Plus, Search, ShieldCheck,
  ShoppingBag, SlidersHorizontal, Smartphone, Sparkles, Tablet, Truck, Watch,
  X, Zap
} from 'lucide-react';
import './styles.css';

const rate = 41.35;

const slides = [
  { eyebrow: 'Новинка', title: 'iPhone 16 Pro', subtitle: 'Створений для Apple Intelligence.', note: 'Від 49 990 ₴', cta: 'Обрати свій', tone: 'titanium', device: 'phone', color: '#b8a99a' },
  { eyebrow: 'MacBook Air M4', title: 'Сила в легкості.', subtitle: 'До 18 годин без підзарядки.', note: 'Від 43 490 ₴', cta: 'Переглянути Mac', tone: 'sky', device: 'laptop', color: '#9eb6c8' },
  { eyebrow: 'Apple Watch Series 10', title: 'Тонший. Розумніший.', subtitle: 'Здоров’я та рух завжди поруч.', note: 'Від 16 890 ₴', cta: 'Обрати Watch', tone: 'peach', device: 'watch', color: '#d9a27e' },
  { eyebrow: 'iPad Air', title: 'Злітай на M3.', subtitle: 'Творчість без зайвих меж.', note: 'Від 27 990 ₴', cta: 'Переглянути iPad', tone: 'violet', device: 'tablet', color: '#a9a2bd' },
  { eyebrow: 'AirPods Pro 2', title: 'Чути більше.', subtitle: 'Активне шумозаглушення нового рівня.', note: 'Від 9 490 ₴', cta: 'Слухати', tone: 'mist', device: 'pods', color: '#f2f2ef' },
  { eyebrow: 'Trade In', title: 'Час для оновлення.', subtitle: 'Обміняй старий пристрій на новий вигідно.', note: 'Оцінка за 10 хвилин', cta: 'Оцінити пристрій', tone: 'lime', device: 'phones', color: '#c5d2ac' },
];

const categories = [
  { name: 'iPhone', icon: Smartphone, bg: '#eef2f6', type: 'phone', color: '#8091a1' },
  { name: 'Mac', icon: Laptop, bg: '#f1eee9', type: 'laptop', color: '#a69c92' },
  { name: 'iPad', icon: Tablet, bg: '#eeeaf4', type: 'tablet', color: '#978da9' },
  { name: 'Watch', icon: Watch, bg: '#f3ebe6', type: 'watch', color: '#c08d6e' },
  { name: 'AirPods', icon: Headphones, bg: '#eef3f0', type: 'pods', color: '#f5f5f2' },
  { name: 'Аксесуари', icon: Zap, bg: '#f4f0e5', type: 'accessory', color: '#d6c281' },
];

const products = [
  { id: 1, name: 'iPhone 16 Pro', category: 'iPhone', price: 1209, oldPrice: 1299, badge: 'Хіт', status: 'В наявності', colors: ['#b8a99a','#2e3030','#e8e4dc','#d8d3c9'], memories: ['128 ГБ','256 ГБ','512 ГБ'], sims: ['eSIM','SIM + eSIM'], type: 'phone', color: '#b8a99a', rating: 4.9 },
  { id: 2, name: 'iPhone 16', category: 'iPhone', price: 899, badge: 'Новинка', status: 'В наявності', colors: ['#91a8c1','#e2dad0','#27292d','#d4c9da'], memories: ['128 ГБ','256 ГБ'], sims: ['eSIM','SIM + eSIM'], type: 'phone', color: '#91a8c1', rating: 4.8 },
  { id: 3, name: 'MacBook Air 13” M4', category: 'Mac', price: 1049, oldPrice: 1099, badge: '−5%', status: '1–3 дні', colors: ['#9eb6c8','#c5bdb2','#2b2d30','#e6e5e2'], memories: ['256 ГБ','512 ГБ'], sims: ['16 ГБ RAM','24 ГБ RAM'], type: 'laptop', color: '#9eb6c8', rating: 5 },
  { id: 4, name: 'Apple Watch Series 10', category: 'Watch', price: 409, badge: 'Вибір', status: 'В наявності', colors: ['#252525','#d9a27e','#d9d8d3'], memories: ['42 мм','46 мм'], sims: ['GPS','GPS + Cellular'], type: 'watch', color: '#d9a27e', rating: 4.9 },
  { id: 5, name: 'iPad Air 11” M3', category: 'iPad', price: 679, badge: 'Новинка', status: 'Передзамовлення', colors: ['#a9a2bd','#9db2be','#d6c4b2','#c8c8c3'], memories: ['128 ГБ','256 ГБ','512 ГБ'], sims: ['Wi‑Fi','Wi‑Fi + Cellular'], type: 'tablet', color: '#a9a2bd', rating: 4.7 },
  { id: 6, name: 'AirPods Pro 2 USB‑C', category: 'AirPods', price: 229, oldPrice: 249, badge: 'Хіт', status: 'В наявності', colors: ['#f0f0ed'], memories: ['USB‑C'], sims: ['MagSafe'], type: 'pods', color: '#e8e8e5', rating: 4.9 },
  { id: 7, name: 'Mac mini M4', category: 'Mac', price: 649, badge: 'Новинка', status: '1–3 дні', colors: ['#d9d9d7'], memories: ['256 ГБ','512 ГБ'], sims: ['16 ГБ RAM','24 ГБ RAM'], type: 'mini', color: '#d9d9d7', rating: 4.8 },
  { id: 8, name: 'Apple Watch Ultra 2', category: 'Watch', price: 829, oldPrice: 899, badge: '−8%', status: 'В наявності', colors: ['#a8a39a','#252525'], memories: ['49 мм'], sims: ['GPS + Cellular'], type: 'watch', color: '#a8a39a', rating: 4.9 },
];

const money = (usd) => `${(Math.round((usd * rate) / 10) * 10).toLocaleString('uk-UA')} ₴`;

function DeviceArt({ type='phone', color='#a8a8a8', compact=false }) {
  return <div className={`device-art ${type} ${compact ? 'compact' : ''}`} style={{'--device': color}} aria-hidden="true">
    {type === 'laptop' ? <><div className="laptop-screen"><span /></div><div className="laptop-base" /></> :
     type === 'watch' ? <><div className="watch-strap top"/><div className="watch-face"><span>10<span className="watch-min">09</span></span></div><div className="watch-strap bottom"/></> :
     type === 'tablet' ? <div className="tablet-body"><span /></div> :
     type === 'pods' ? <><div className="pod left"><i/></div><div className="pod right"><i/></div><div className="pod-case"/></> :
     type === 'mini' ? <div className="mini-body"><span/></div> :
     type === 'phones' ? <><div className="phone-body back"><i/><b/><b/></div><div className="phone-body front"><span/><i/></div></> :
     type === 'accessory' ? <div className="charger"><span/></div> :
     <div className="phone-body"><span/><i/><b/><b/></div>}
  </div>
}

function Header({ cartCount, onCart, onSearch }) {
  const [menu, setMenu] = useState(false);
  return <>
    <div className="topline"><div className="container top-inner"><span>Безкоштовна доставка від 5 000 ₴</span><span className="desktop-only">Курс сьогодні: <b>$1 = {rate.toFixed(2)} ₴</b></span></div></div>
    <header className="header">
      <div className="container header-main">
        <button className="icon-button mobile-only" onClick={()=>setMenu(true)} aria-label="Відкрити меню"><Menu size={22}/></button>
        <a className="logo" href="#top" aria-label="YABLUKA — на головну"><span className="logo-mark">Y</span>YABLUKA</a>
        <nav className="desktop-nav" aria-label="Головна навігація">
          <a href="#catalog">Каталог</a><a href="#used">Вживана техніка</a><a href="#tradein">Trade In</a><a href="#service">Сервіс</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={onSearch} aria-label="Пошук"><Search size={20}/></button>
          <button className="icon-button desktop-only" aria-label="Особистий кабінет"><CircleUserRound size={20}/></button>
          <button className="cart-button" onClick={onCart} aria-label={`Кошик, товарів: ${cartCount}`}><ShoppingBag size={20}/><span className="desktop-only">Кошик</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
        </div>
      </div>
    </header>
    {menu && <div className="mobile-menu-backdrop" onClick={()=>setMenu(false)}><aside className="mobile-menu" onClick={e=>e.stopPropagation()}><div className="mobile-menu-head"><a className="logo" href="#top"><span className="logo-mark">Y</span>YABLUKA</a><button className="icon-button" onClick={()=>setMenu(false)} aria-label="Закрити меню"><X/></button></div><nav><a href="#catalog" onClick={()=>setMenu(false)}>Каталог <ChevronRight/></a><a href="#used" onClick={()=>setMenu(false)}>Вживана техніка <ChevronRight/></a><a href="#tradein" onClick={()=>setMenu(false)}>Trade In <ChevronRight/></a><a href="#service" onClick={()=>setMenu(false)}>Сервіс <ChevronRight/></a></nav><div className="menu-contact"><span>Допоможемо з вибором</span><a href="tel:+380800330016">0 800 330 016</a><small>Щодня, 09:00–21:00</small></div></aside></div>}
  </>
}

function Hero() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(null);
  useEffect(()=>{ const id=setInterval(()=>setCurrent(v=>(v+1)%slides.length),6500); return ()=>clearInterval(id); },[]);
  const slide = slides[current];
  const move = d => setCurrent(v=>(v+d+slides.length)%slides.length);
  return <section className={`hero tone-${slide.tone}`} id="top" onTouchStart={e=>touchStart.current=e.touches[0].clientX} onTouchEnd={e=>{if(touchStart.current!==null && Math.abs(e.changedTouches[0].clientX-touchStart.current)>45) move(e.changedTouches[0].clientX<touchStart.current?1:-1);touchStart.current=null}}>
    <div className="hero-orb one"/><div className="hero-orb two"/>
    <div className="container hero-inner">
      <div className="hero-copy" key={`c-${current}`}><span className="eyebrow"><Sparkles size={14}/>{slide.eyebrow}</span><h1>{slide.title}</h1><p>{slide.subtitle}</p><strong>{slide.note}</strong><div className="hero-actions"><a className="btn primary" href="#catalog">{slide.cta}<ArrowRight size={18}/></a><button className="btn text">Дізнатися більше</button></div></div>
      <div className="hero-visual" key={`v-${current}`}><div className="product-glow"/><DeviceArt type={slide.device} color={slide.color}/><div className="hero-chip"><BadgeCheck size={18}/><span><b>Офіційна гарантія</b><small>12 місяців</small></span></div></div>
      <div className="slider-controls"><button onClick={()=>move(-1)} aria-label="Попередній слайд"><ArrowLeft/></button><div className="slider-dots">{slides.map((_,i)=><button key={i} className={i===current?'active':''} onClick={()=>setCurrent(i)} aria-label={`Слайд ${i+1}`}/>)}</div><button onClick={()=>move(1)} aria-label="Наступний слайд"><ArrowRight/></button></div>
    </div>
  </section>
}

function Benefits() {
  return <section className="benefits container" aria-label="Переваги магазину">
    {[ [BadgeCheck,'Тільки перевірена техніка','Гарантуємо оригінальність'], [Truck,'Швидка доставка','Новою Поштою по Україні'], [ShieldCheck,'Гарантія до 24 місяців','Можна додати до покупки'], [PackageCheck,'Легке повернення','14 днів на рішення'] ].map(([Icon,t,s])=><div className="benefit" key={t}><span><Icon/></span><div><b>{t}</b><small>{s}</small></div></div>)}
  </section>
}

function Categories({ onChoose }) {
  return <section className="section container" aria-labelledby="cat-title"><div className="section-head"><div><span className="kicker">Обирай своє</span><h2 id="cat-title">Техніка для кожного дня</h2></div><a href="#catalog">Увесь каталог <ArrowRight/></a></div><div className="category-grid">{categories.map(cat=><button className="category-card" key={cat.name} onClick={()=>onChoose(cat.name)} style={{'--cat-bg':cat.bg}}><span className="category-art"><DeviceArt type={cat.type} color={cat.color} compact/></span><span className="category-name">{cat.name}</span><span className="category-link">Переглянути <ChevronRight/></span></button>)}</div></section>
}

function ProductCard({ product, onAdd, favorite, onFavorite, onQuick }) {
  const [color,setColor]=useState(0); const [memory,setMemory]=useState(0); const [sim,setSim]=useState(0);
  return <article className="product-card">
    <div className="product-media"><span className={`badge ${product.badge.includes('−')?'sale':''}`}>{product.badge}</span><button className={`heart ${favorite?'active':''}`} onClick={()=>onFavorite(product.id)} aria-label={favorite?'Прибрати з обраного':'Додати в обране'}><Heart size={19} fill={favorite?'currentColor':'none'}/></button><button className="media-trigger" onClick={()=>onQuick(product)} aria-label={`Швидкий перегляд ${product.name}`}><DeviceArt type={product.type} color={product.colors[color]} compact/></button><button className="quick-view" onClick={()=>onQuick(product)}>Швидкий перегляд</button></div>
    <div className="product-body"><div className="availability"><i className={product.status==='В наявності'?'ok':'wait'}/>{product.status}</div><h3>{product.name}</h3><div className="rating">★ {product.rating} <span>• 28 відгуків</span></div>
      <div className="variant-row"><span>Колір</span><div>{product.colors.map((c,i)=><button key={c} onClick={()=>setColor(i)} className={`swatch ${i===color?'active':''}`} style={{'--swatch':c}} aria-label={`Колір ${i+1}`}/>)}</div></div>
      <div className="selectors"><label><span className="sr-only">Пам’ять</span><select value={memory} onChange={e=>setMemory(Number(e.target.value))}>{product.memories.map((m,i)=><option value={i} key={m}>{m}</option>)}</select><ChevronDown/></label><label><span className="sr-only">SIM або конфігурація</span><select value={sim} onChange={e=>setSim(Number(e.target.value))}>{product.sims.map((s,i)=><option value={i} key={s}>{s}</option>)}</select><ChevronDown/></label></div>
      <div className="price-row"><div><strong>{money(product.price + memory*110)}</strong>{product.oldPrice&&<del>{money(product.oldPrice + memory*110)}</del>}<small>${product.price + memory*110}</small></div><button className="add-button" onClick={()=>onAdd({...product, selectedMemory:product.memories[memory], selectedColor:product.colors[color], finalPrice:product.price+memory*110})} aria-label={`Додати ${product.name} у кошик`}><ShoppingBag/></button></div>
    </div>
  </article>
}

function Catalog({ activeCategory, setActiveCategory, onAdd, favorites, toggleFavorite, onQuick }) {
  const [sort,setSort]=useState('popular'); const [filterOpen,setFilterOpen]=useState(false); const [available,setAvailable]=useState(false);
  const filtered=useMemo(()=>products.filter(p=>(activeCategory==='Усі'||p.category===activeCategory)&&(!available||p.status==='В наявності')).sort((a,b)=>sort==='cheap'?a.price-b.price:sort==='new'?Number(b.badge==='Новинка')-Number(a.badge==='Новинка'):b.rating-a.rating),[activeCategory,sort,available]);
  return <section className="catalog section" id="catalog"><div className="container"><div className="section-head catalog-title"><div><span className="kicker">Популярне зараз</span><h2>Знайди свій Apple</h2></div><p>Ціни оновлено сьогодні о 09:15</p></div>
    <div className="catalog-toolbar"><div className="category-tabs" role="tablist">{['Усі','iPhone','Mac','iPad','Watch','AirPods'].map(c=><button key={c} role="tab" aria-selected={activeCategory===c} className={activeCategory===c?'active':''} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div><div className="filter-actions"><button className="filter-btn" onClick={()=>setFilterOpen(!filterOpen)}><SlidersHorizontal/>Фільтри</button><label className="sort"><span>Сортувати:</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Популярні</option><option value="cheap">Спочатку дешевші</option><option value="new">Новинки</option></select><ChevronDown/></label></div></div>
    {filterOpen&&<div className="filter-panel"><div><b>Наявність</b><label className="check"><input type="checkbox" checked={available} onChange={e=>setAvailable(e.target.checked)}/><span><Check/></span>Тільки в наявності</label></div><div><b>Стан</b><div className="pills"><button className="active">Новий</button><button>Вживаний</button></div></div><div><b>Ціна</b><div className="price-range"><span>5 000 ₴</span><i/><span>80 000 ₴</span></div></div></div>}
    <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} favorite={favorites.includes(p.id)} onFavorite={toggleFavorite} onQuick={onQuick}/>)}</div>
    <div className="catalog-more"><button className="btn outline">Показати ще 24 товари</button><small>Показано {filtered.length} із 1 436 товарів</small></div></div></section>
}

function TradeIn() { return <section className="container tradein" id="tradein"><div className="trade-copy"><span className="kicker light">Trade In</span><h2>Старий Apple.<br/>Нова історія.</h2><p>Оцінимо ваш пристрій за 10 хвилин і зарахуємо його вартість у нову покупку.</p><a className="btn white" href="#tradein-form">Оцінити пристрій <ArrowRight/></a><div className="trade-stats"><span><b>до 85%</b><small>від ринкової ціни</small></span><span><b>10 хв</b><small>на оцінку</small></span></div></div><div className="trade-visual"><div className="trade-circle"/><DeviceArt type="phones" color="#d5d2ca"/><span className="trade-label"><Sparkles/>Вигода до 32 000 ₴</span></div></section> }

function UsedSection() { return <section className="section container" id="used"><div className="used-card"><div className="used-image"><DeviceArt type="phone" color="#5f6974"/><span className="quality-tag"><Check/>Пройдено 42 перевірки</span></div><div className="used-copy"><span className="kicker">YABLUKA Re:Store</span><h2>Вживаний —<br/>не означає гірший.</h2><p>Кожен пристрій проходить діагностику, очищення та отримує нашу гарантію до 12 місяців.</p><ul><li><BatteryCharging/>Акумулятор від 85%</li><li><ShieldCheck/>Гарантія магазину</li><li><Sparkles/>Чесний опис стану</li></ul><button className="btn primary">Переглянути вживані <ArrowRight/></button></div></div></section> }

function ServiceAndReviews() { return <><section className="section service container" id="service"><div className="section-head"><div><span className="kicker">Ми поруч</span><h2>Сервіс після покупки</h2></div></div><div className="service-grid">{[[ShieldCheck,'Захист+','Продовжена гарантія до 24 місяців та заміна без зайвих питань.'],[Zap,'Швидкий сервіс','Діагностика в день звернення. Більшість ремонтів — за 1–3 дні.'],[CircleUserRound,'Особистий експерт','Допоможемо перенести дані, налаштувати iCloud і навчимо нового.']].map(([Icon,t,d],i)=><article className={i===0?'featured':''} key={t}><span><Icon/></span><h3>{t}</h3><p>{d}</p><a href="#service">Детальніше <ChevronRight/></a></article>)}</div></section><section className="reviews"><div className="container reviews-inner"><div><span className="kicker">Нас рекомендують</span><h2>4,9 із 5 — і це про турботу.</h2></div><div className="review-card"><div className="stars">★★★★★</div><blockquote>“Допомогли обрати MacBook для дизайну, перенесли всі файли й відправили в той самий день. Саме так має працювати сервіс.”</blockquote><footer><span>ОМ</span><div><b>Олена Мельник</b><small>Покупка підтверджена • Google</small></div></footer></div><div className="review-score"><strong>4,9</strong><span className="stars">★★★★★</span><small>1 284 відгуки</small></div></div></section></> }

function Footer(){ return <footer className="footer"><div className="container footer-top"><div className="footer-brand"><a className="logo inverse" href="#top"><span className="logo-mark">Y</span>YABLUKA</a><p>Техніка Apple з турботою.<br/>Нова та перевірена.</p><a href="tel:+380800330016">0 800 330 016</a><small>Безкоштовно по Україні</small></div><div><b>Покупцям</b><a href="#catalog">Каталог</a><a href="#tradein">Trade In</a><a href="#used">Вживана техніка</a><a href="#service">Доставка й оплата</a></div><div><b>Про YABLUKA</b><a href="#service">Про нас</a><a href="#service">Магазини</a><a href="#service">Гарантія</a><a href="#service">Контакти</a></div><div className="newsletter"><b>Новини без спаму</b><p>Знижки, новинки та корисні поради.</p><form onSubmit={e=>e.preventDefault()}><label><span className="sr-only">Ваш email</span><input type="email" required placeholder="Ваш email"/></label><button aria-label="Підписатися"><ArrowRight/></button></form></div></div><div className="container footer-bottom"><span>© 2026 YABLUKA. Всі права захищені.</span><div><a href="#">Політика конфіденційності</a><a href="#">Публічна оферта</a></div><span>Visa · Mastercard · Apple Pay</span></div></footer> }

function CartDrawer({ cart, setCart, open, setOpen }) {
  const total=cart.reduce((s,i)=>s+i.finalPrice*i.qty,0);
  const qty=(id,d)=>setCart(c=>c.map(i=>i.cartId===id?{...i,qty:Math.max(1,i.qty+d)}:i));
  return <div className={`drawer-layer ${open?'open':''}`} aria-hidden={!open}><div className="drawer-scrim" onClick={()=>setOpen(false)}/><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Кошик"><div className="drawer-head"><div><span>Ваш кошик</span><small>{cart.length} {cart.length===1?'товар':'товари'}</small></div><button className="icon-button" onClick={()=>setOpen(false)} aria-label="Закрити кошик"><X/></button></div><div className="cart-items">{cart.length===0?<div className="empty-cart"><span><ShoppingBag/></span><h3>Кошик поки порожній</h3><p>Додайте техніку, яка вам сподобалась.</p><button className="btn primary" onClick={()=>setOpen(false)}>До каталогу</button></div>:cart.map(i=><div className="cart-item" key={i.cartId}><div className="cart-art"><DeviceArt type={i.type} color={i.selectedColor} compact/></div><div className="cart-info"><div><b>{i.name}</b><button onClick={()=>setCart(c=>c.filter(x=>x.cartId!==i.cartId))} aria-label={`Видалити ${i.name}`}><X/></button></div><small>{i.selectedMemory} · {i.sims[0]}</small><strong>{money(i.finalPrice)}</strong><div className="quantity"><button onClick={()=>qty(i.cartId,-1)} aria-label={`Зменшити кількість ${i.name}`}><Minus/></button><span aria-live="polite">{i.qty}</span><button onClick={()=>qty(i.cartId,1)} aria-label={`Збільшити кількість ${i.name}`}><Plus/></button></div></div></div>)}</div>{cart.length>0&&<div className="cart-footer"><div className="delivery-note"><Truck/><span><b>Безкоштовна доставка</b><small>для цього замовлення</small></span></div><div className="cart-total"><span>Разом</span><strong>{money(total)}</strong></div><button className="btn primary wide" onClick={()=>alert('Демо: перехід до оформлення замовлення')}>Оформити замовлення <ArrowRight/></button><button className="one-click" onClick={()=>alert('Демо: заявка «Купити в 1 клік»')}>Купити в 1 клік</button></div>}</aside></div>
}

function SearchOverlay({ open, onClose }) { const [q,setQ]=useState(''); const found=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())).slice(0,4); return open&&<div className="search-overlay"><div className="container search-box"><div className="search-input"><Search/><label><span className="sr-only">Пошук товарів</span><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Знайти iPhone, Mac або аксесуар…"/></label><button className="icon-button" onClick={onClose} aria-label="Закрити пошук"><X/></button></div>{q&&<div className="search-results"><span>Результати пошуку</span>{found.length?found.map(p=><a href="#catalog" onClick={onClose} key={p.id}><div><DeviceArt type={p.type} color={p.color} compact/></div><p><b>{p.name}</b><small>{p.status}</small></p><strong>{money(p.price)}</strong><ChevronRight/></a>):<p>Нічого не знайдено</p>}</div>} {!q&&<div className="search-hints"><span>Часто шукають</span>{['iPhone 16 Pro','MacBook Air M4','AirPods Pro','Apple Watch'].map(x=><button key={x} onClick={()=>setQ(x)}>{x}<ArrowRight/></button>)}</div>}</div></div> }

function QuickView({ product, onClose, onAdd }) { if(!product)return null; return <div className="modal-layer" onClick={onClose}><div className="quick-modal" role="dialog" aria-modal="true" aria-label={`Швидкий перегляд ${product.name}`} onClick={e=>e.stopPropagation()}><button className="modal-close icon-button" onClick={onClose} aria-label="Закрити швидкий перегляд"><X/></button><div className="quick-art"><DeviceArt type={product.type} color={product.color}/></div><div className="quick-copy"><span className="availability"><i className="ok"/>В наявності</span><h2>{product.name}</h2><p>Офіційний пристрій Apple з гарантією та швидкою доставкою по Україні.</p><strong>{money(product.price)}</strong><small>${product.price} · курс {rate.toFixed(2)}</small><button className="btn primary wide" onClick={()=>{onAdd({...product,selectedMemory:product.memories[0],selectedColor:product.colors[0],finalPrice:product.price});onClose();}}>Додати в кошик <ShoppingBag/></button><ul><li><Truck/>Безкоштовна доставка</li><li><ShieldCheck/>12 місяців гарантії</li></ul></div></div></div> }

function FloatingContact(){const [open,setOpen]=useState(false);return <div className={`floating-contact ${open?'open':''}`}><div className="contact-options"><a href="https://t.me/" aria-label="Telegram"><MessageCircle/></a><a href="https://wa.me/" aria-label="WhatsApp"><span>W</span></a><a href="https://instagram.com/" aria-label="Instagram"><Camera/></a></div><button onClick={()=>setOpen(!open)} aria-label="Зв'язатися з нами">{open?<X/>:<MessageCircle/>}</button></div>}

function App(){
  const [cart,setCart]=useState([]),[cartOpen,setCartOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false),[category,setCategory]=useState('Усі'),[favorites,setFavorites]=useState([]),[quick,setQuick]=useState(null);
  const add=p=>{setCart(c=>[...c,{...p,cartId:`${p.id}-${Date.now()}`,qty:1}]);setCartOpen(true)};
  const choose=c=>{setCategory(c);setTimeout(()=>document.querySelector('#catalog')?.scrollIntoView({behavior:'smooth'}),50)};
  return <><a className="skip-link" href="#main">До основного вмісту</a><Header cartCount={cart.reduce((s,i)=>s+i.qty,0)} onCart={()=>setCartOpen(true)} onSearch={()=>setSearchOpen(true)}/><main id="main"><Hero/><Benefits/><Categories onChoose={choose}/><Catalog activeCategory={category} setActiveCategory={setCategory} onAdd={add} favorites={favorites} toggleFavorite={id=>setFavorites(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id])} onQuick={setQuick}/><TradeIn/><UsedSection/><ServiceAndReviews/></main><Footer/><FloatingContact/><CartDrawer cart={cart} setCart={setCart} open={cartOpen} setOpen={setCartOpen}/><SearchOverlay open={searchOpen} onClose={()=>setSearchOpen(false)}/><QuickView product={quick} onClose={()=>setQuick(null)} onAdd={add}/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
