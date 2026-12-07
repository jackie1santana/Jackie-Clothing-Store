import { money, Product } from '../catalog';

export function ProductArt({product}: {product: Product}) {
  const outline = '#29251f';
  return <svg viewBox="0 0 320 220" className="product-art" style={{background: product.backdrop}} aria-hidden="true">
    <ellipse cx="160" cy="195" rx="73" ry="8" fill="#372d29" opacity=".13"/>
    <g stroke={outline} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {product.kind === 'coat' && <>
        <path d="M137 39 107 52 77 129l25 16 20-42-6 79q44 13 88 0l-6-79 20 42 25-16-30-77-30-13-23 15z" fill={product.color}/>
        <path d="m137 39-11 37 34 30 34-30-11-37-23 15z" fill="#c9a884"/>
        <path d="m160 54-12 11 12 41 12-41z" fill={product.color}/>
        <path d="M160 106v76M121 121h78M127 137l22 6M193 137l-22 6" fill="none"/>
        <path d="M147 118h27v10h-27z" fill="#dac8aa"/>
      </>}
      {product.kind === 'jacket' && <>
        <path d="m134 49-35 13-23 87 24 10 18-55v70h84v-70l18 55 24-10-23-87-35-13-26 18z" fill={product.color}/>
        <path d="m134 49-7 32 33-14 33 14-7-32-26 18z" fill="#808e76"/>
        <path d="M160 68v106m-33-70h24v22h-24zm42 0h24v22h-24z" fill="none"/>
      </>}
      {product.kind === 'tee' && <>
        <path d="m136 52-33 9-35 42 33 21 19-23v71h80v-71l19 23 33-21-35-42-33-9q-24 16-48 0z" fill={product.color}/>
        <path d="M136 52q24 31 48 0m-62 111h76" fill="none"/>
      </>}
      {product.kind === 'sweater' && <>
        <path d="m132 47-32 15-29 83 29 12 21-56-2 75h82l-2-75 21 56 29-12-29-83-32-15q-28 15-56 0z" fill={product.color}/>
        <path d="M133 48q27 26 54 0m-69 116h83m-127-28 27 9m118 0 27-9" fill="none"/>
        <path d="M141 72v85m13-82v82m12-82v82m13-85v85" stroke="#b8c4db" opacity=".48"/>
      </>}
      {product.kind === 'bag' && <>
        <path d="M131 97V70a29 29 0 0 1 58 0v27" fill="none" stroke={product.color} strokeWidth="11"/>
        <path d="m100 91 13 92h94l13-92z" fill={product.color}/>
        <path d="m120 104 10 63m70-63-10 63m-47-47h34v27h-34z" fill="none"/>
      </>}
      {product.kind === 'cap' && <>
        <path d="M96 134q2-65 60-65 63 0 72 69l-109 13z" fill={product.color}/>
        <path d="M124 143q51-32 112-11 36 13 26 24-25 19-107 8z" fill={product.color}/>
        <path d="M157 69q22 29 25 60m-55-32q-11 16-12 37" fill="none"/>
        <path d="M132 110h26v11h-26z" fill="#e6d3b8"/>
      </>}
    </g>
  </svg>;
}

export default function Item({product, add}: {product: Product; add: (product: Product) => void}) {
  return <article className="product">
    <ProductArt product={product}/>
    <div className="product-body">
      <p className="eyebrow">{product.category}</p>
      <h3>{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <div className="product-action">
        <strong>{money(product.price)}</strong>
        <button type="button" className="button" aria-label={`Add ${product.title} to bag`} onClick={() => add(product)}>Add to bag</button>
      </div>
    </div>
  </article>;
}
