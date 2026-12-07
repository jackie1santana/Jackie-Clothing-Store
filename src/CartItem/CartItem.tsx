import { CartItem as Line, money, Product } from '../catalog';

export default function CartItem({item, add, remove}: {item: Line; add: (product: Product) => void; remove: (id: number) => void}) {
  return <li className="cart-line">
    <div><h3>{item.title}</h3><p>{money(item.price)} each</p></div>
    <div>
      <div className="quantity" aria-label={`Quantity for ${item.title}`}>
        <button type="button" aria-label={`Remove one ${item.title}`} onClick={() => remove(item.id)}>−</button>
        <output aria-label={`${item.title} quantity`}>{item.amount}</output>
        <button type="button" aria-label={`Add one ${item.title}`} onClick={() => add(item)}>+</button>
      </div>
      <p className="line-total">{money(item.amount * item.price)}</p>
    </div>
  </li>;
}
