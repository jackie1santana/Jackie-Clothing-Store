import { useState } from 'react';
import Cart from './Cart/Cart';
import Item from './Item/Item';
import { CartItem, Category, categories, Product, products } from './catalog';
import './store.css';

const filters: Array<'All' | Category> = ['All', ...categories];

export default function App() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const [bag, setBag] = useState<CartItem[]>([]);
  const [lastAdded, setLastAdded] = useState('');
  const count = bag.reduce((sum, item) => sum + item.amount, 0);
  const selection = filter === 'All' ? products : products.filter(product => product.category === filter);
  const add = (product: Product) => {
    setBag(lines => lines.some(line => line.id === product.id)
      ? lines.map(line => line.id === product.id ? {...line, amount: line.amount + 1} : line)
      : [...lines, {...product, amount: 1}]);
    setLastAdded(`${product.title} added to your bag.`);
  };
  const remove = (id: number) => setBag(lines => lines.flatMap(line =>
    line.id === id ? line.amount > 1 ? [{...line, amount: line.amount - 1}] : [] : [line]));
  return <>
    <header className="site-header">
      <div className="shell site-bar">
        <a href="#top" className="brand"><span aria-hidden="true">JS</span> Santana Studio</a>
        <Cart lines={bag} count={count} add={add} remove={remove} complete={() => {setBag([]); setLastAdded('');}}/>
      </div>
    </header>
    <main className="shell" id="top">
      <section className="hero">
        <p className="eyebrow">THE EVERYDAY EDIT · 01</p>
        <h1>Good things<br/>to wear out.</h1>
        <p>Six illustrated staples. Designed as a storefront demo, from first browse to checkout.</p>
        <a href="#collection">Explore the collection ↓</a>
        <span className="hero-mark" aria-hidden="true">SS</span>
      </section>
      <section id="collection" aria-labelledby="collection-title">
        <div className="collection-top"><div><p className="eyebrow">THE DEMO CATALOG</p><h2 id="collection-title">The collection</h2></div><p>{selection.length} {selection.length === 1 ? 'style' : 'styles'}</p></div>
        <div className="filters" role="group" aria-label="Filter by category">
          {filters.map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
        </div>
        <p role="status" className="bag-status">{lastAdded}</p>
        <div className="product-grid">{selection.map(product => <Item key={product.id} {...{product, add}}/>)}</div>
      </section>
    </main>
    <footer className="shell footer">Santana Studio <span>Portfolio demo · No real orders or payments</span></footer>
  </>;
}
