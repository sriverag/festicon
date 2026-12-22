import 'festicon/auto';
import { ArrowRight, Bell, Calendar, Heart, House, Mail, MapPin, Menu, MessageSquare, Plus, Search, Settings, ShoppingCart, Star, User } from 'lucide-react';
import { useRef, useState, type MouseEvent } from 'react';
import { PreviewBar } from './PreviewBar';
import { KINDS, PRODUCTS, type Product } from './products';

const NAV = [
  { icon: House, label: 'Home' },
  { icon: Heart, label: 'Saved' },
  { icon: Mail, label: 'Messages' },
  { icon: Calendar, label: 'Workshops' },
  { icon: MapPin, label: 'Our studio' },
  { icon: Settings, label: 'Settings' },
];

const TABS = [
  { icon: House, label: 'Home' },
  { icon: Search, label: 'Search' },
  { icon: Heart, label: 'Saved' },
  { icon: Mail, label: 'Messages' },
  { icon: User, label: 'Account' },
];

type View = 'All' | 'Saved' | Product['kind'];

export function App() {
  const [saved, setSaved] = useState<string[]>(['moon']);
  const [cart, setCart] = useState(2);
  const [view, setView] = useState<View>('All');
  const [words, setWords] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const toggle = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const sought = words.trim().toLowerCase();
  const shown = PRODUCTS.filter((p) => (view === 'Saved' ? saved.includes(p.id) : view === 'All' || p.kind === view) && p.name.toLowerCase().includes(sought));
  const page = view === 'Saved' ? 'Saved' : 'Home';
  // This is a demo, so the other links have no page behind them.
  const open = (label: string, event: MouseEvent) => {
    if (label === 'Search') {
      event.preventDefault(); // following the link would take the focus away again
      search.current?.focus();
    }
    if (label !== 'Home' && label !== 'Saved') return;
    setView(label === 'Saved' ? 'Saved' : 'All');
    setWords('');
  };

  return (
    <div className="shop" id="top">
      <PreviewBar />

      <aside className="rail">
        <a className="brand" href="#top"><img src={`${import.meta.env.BASE_URL}mark.svg`} alt="" />Wheel &amp; Kiln</a>
        <nav>
          {NAV.map(({ icon: Icon, label }) => (
            <a key={label} href="#top" className={label === page ? 'on' : ''} data-nav={label} onClick={(event) => open(label, event)}>
              <Icon size={33} />
              {label}
              {label === 'Saved' && <b key={saved.length}>{saved.length}</b>}
              {label === 'Messages' && <b>1</b>}
            </a>
          ))}
        </nav>
        <a className="account" href="#top"><User size={31} /><span>Ana Torres<small>Member since 2021</small></span></a>
      </aside>

      <header className="top">
        <button className="menu" aria-label="Menu"><Menu size={30} /></button>
        <a className="brand small" href="#top">Wheel &amp; Kiln</a>
        <label className="search"><Search size={27} /><input ref={search} type="search" aria-label="Search the shop" placeholder="Search mugs, bowls, vases" value={words} onChange={(e) => setWords(e.target.value)} /></label>
        <button className="round" aria-label="Chat with the studio"><MessageSquare size={30} /></button>
        <button className="round dot" aria-label="Notifications"><Bell size={30} /></button>
        <button className="cart" aria-label={`Cart, ${cart} items`}>
          <ShoppingCart size={35} /><span>Cart</span><b key={cart}>{cart}</b>
        </button>
      </header>

      <main>
        {page === 'Home' && !sought && (
          <section className="hero">
            <h1>New from the kiln</h1>
            <p>Forty pieces, thrown by hand this week.</p>
            <a className="button" href="#made">See the drop <ArrowRight size={24} /></a>
          </section>
        )}

        <div className="head" id="made">
          <h2>{page === 'Saved' ? 'Saved for later' : 'Made this week'}</h2>
          <div className="filters">
            {(['All', ...KINDS] as const).map((kind) => (
              <button key={kind} className={kind === view ? 'on' : ''} aria-pressed={kind === view} onClick={() => setView(kind)}>{kind}</button>
            ))}
          </div>
        </div>

        <div className="grid">
          {shown.map((p) => (
            <article key={p.id} data-product={p.id}>
              <div className="photo">
                <img src={`${import.meta.env.BASE_URL}pots/${p.id}.jpg`} alt={p.name} />
                <button className={saved.includes(p.id) ? 'heart on' : 'heart'} aria-label={`Save ${p.name}`} aria-pressed={saved.includes(p.id)} onClick={() => toggle(p.id)}>
                  <Heart size={34} />
                </button>
              </div>
              <h3>{p.name}</h3>
              <p><Star size={21} />{p.rating}<span>${p.price}</span></p>
              <button className="add" aria-label={`Add ${p.name} to cart`} onClick={() => setCart((n) => n + 1)}><Plus size={29} /></button>
            </article>
          ))}
          {shown.length === 0 && <p className="none">{page === 'Saved' && !saved.length ? 'Nothing saved yet.' : `Nothing here called “${words.trim()}”.`}</p>}
        </div>
      </main>

      <nav className="tabs">
        {TABS.map(({ icon: Icon, label }) => (
          <a key={label} href="#top" className={label === page ? 'on' : ''} data-tab={label} onClick={(event) => open(label, event)}><Icon size={33} />{label}</a>
        ))}
      </nav>
    </div>
  );
}
