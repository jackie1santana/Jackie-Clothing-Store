import { useRef, useState } from 'react';
import { CartItem as Line, money, Product } from '../catalog';
import CartItem from '../CartItem/CartItem';

type Props = {
  lines: Line[]; count: number; add: (product: Product) => void;
  remove: (id: number) => void; complete: () => void;
};

export default function Cart({lines, count, add, remove, complete}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState<'bag' | 'review' | 'done'>('bag');
  const [receipt, setReceipt] = useState({count: 0, total: 0});
  const total = lines.reduce((sum, line) => sum + line.price * line.amount, 0);
  const show = () => {setStep('bag'); dialog.current?.showModal();};
  const close = () => dialog.current?.close();
  const finish = () => {
    if (count === 0) return;
    setReceipt({count, total});
    setStep('done');
    complete();
  };
  return <>
    <button ref={trigger} type="button" className="bag-button" onClick={show} aria-label={`Open bag (${count} ${count === 1 ? 'item' : 'items'})`}>Bag <span>{count}</span></button>
    <dialog ref={dialog} aria-labelledby="bag-title" onClose={() => {setStep('bag'); trigger.current?.focus();}}>
      <header className="dialog-heading">
        <h2 id="bag-title">{step === 'bag' ? 'Your bag' : step === 'review' ? 'Demo checkout' : 'Demo complete'}</h2>
        <button type="button" className="close" aria-label="Close bag" onClick={close}>×</button>
      </header>
      {step === 'bag' && <>
        {count === 0 ? <p>Your bag is empty.</p> : <>
          <ul className="cart-list">{lines.map(item => <CartItem key={item.id} item={item} add={add} remove={remove}/>)}</ul>
          <p className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></p>
          <button className="button full" type="button" onClick={() => setStep('review')}>Review demo checkout</button>
        </>}
      </>}
      {step === 'review' && <>
        <p>This is a practice checkout. No payment, address, or account is collected.</p>
        <p className="cart-total"><span>{count} {count === 1 ? 'item' : 'items'}</span><strong>{money(total)}</strong></p>
        <button className="button full" type="button" onClick={finish}>Simulate order</button>
        <button className="text-button" type="button" onClick={() => setStep('bag')}>Back to bag</button>
      </>}
      {step === 'done' && <>
        <p role="status">Simulated {receipt.count}-item order for {money(receipt.total)}. No order was placed and nothing was charged.</p>
        <button className="button full" type="button" onClick={close}>Back to the collection</button>
      </>}
    </dialog>
  </>;
}
