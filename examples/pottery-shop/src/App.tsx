import 'festicon/auto';
import { ArrowRight, Bell, Calendar, Heart, House, Mail, MapPin, Menu, MessageSquare, Plus, Search, Settings, ShoppingCart, Star, User } from 'lucide-react';
import { useState } from 'react';
import { PreviewBar } from './PreviewBar';
import { PRODUCTS } from './products';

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

export function App() {
  const [saved, setSaved] = useState<string[]>(['moon']);
  const [cart, setCart] = useState(2);
  const toggle = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="shop">
      <PreviewBar />

      <aside className="rail">
        <a className="brand" href="#top"><img src="/mark.svg" alt="" />Wheel &amp; Kiln</a>
        <nav>
          {NAV.map(({ icon: Icon, label }, i) => (
            <a key={label} href="#top" className={i === 0 ? 'on' : ''} data-nav={label}>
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
        <label className="search"><Search size={27} /><input placeholder="Search mugs, bowls, vases" /></label>
        <button className="round" aria-label="Chat with the studio"><MessageSquare size={30} /></button>
        <button className="round dot" aria-label="Notifications"><Bell size={30} /></button>
        <button className="cart" aria-label={`Cart, ${cart} items`}>
          <ShoppingCart size={35} /><span>Cart</span><b key={cart}>{cart}</b>
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <h1>New from the kiln</h1>
          <p>Forty pieces, thrown by hand this week.</p>
          <a className="button" href="#made">See the drop <ArrowRight size={24} /></a>
        </section>

        <div className="head" id="made">
          <h2>Made this week</h2>
          <div className="filters"><span className="on">All</span><span>Mugs</span><span>Bowls</span><span>Vases</span><span>Table</span></div>
        </div>

        <div className="grid">
          {PRODUCTS.map((p) => (
            <article key={p.id} data-product={p.id}>
              <div className="photo">
                <img src={`/pots/${p.id}.jpg`} alt={p.name} />
                <button className={saved.includes(p.id) ? 'heart on' : 'heart'} aria-label={`Save ${p.name}`} aria-pressed={saved.includes(p.id)} onClick={() => toggle(p.id)}>
                  <Heart size={34} />
                </button>
              </div>
              <h3>{p.name}</h3>
              <p><Star size={21} />{p.rating}<span>${p.price}</span></p>
              <button className="add" aria-label={`Add ${p.name} to cart`} onClick={() => setCart((n) => n + 1)}><Plus size={29} /></button>
            </article>
          ))}
        </div>
      </main>

      <nav className="tabs">
        {TABS.map(({ icon: Icon, label }, i) => (
          <a key={label} href="#top" className={i === 0 ? 'on' : ''} data-tab={label}><Icon size={33} />{label}</a>
        ))}
      </nav>
    </div>
  );
}
