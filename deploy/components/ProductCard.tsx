'use client'

import { useCart } from '@/lib/cart-context'
import { SHOP_URL } from './site/Btn'

interface Product {
  id: number
  name: string
  brand: string
  category: string
  price: number
  badge: string
  image: string
  spec: string
  inStock: boolean
}

/** Cut-out version of the product photo (transparent WebP in /public/products), falls back to the original. */
export function cutout(image: string) {
  const m = image.match(/\/([^/]+)\.(avif|png|jpe?g|webp)$/i)
  return m ? `/products/${m[1]}.webp` : image
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  return (
    <div className="pc">
      {product.badge === 'new' && <span className="new">NEW</span>}
      <a className="imlink" href={SHOP_URL} target="_blank" rel="noopener noreferrer" aria-label={`Shop ${product.name}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="im"><img src={cutout(product.image)} alt={product.name} loading="lazy" /></div>
      </a>
      <small>{product.brand.toUpperCase()}</small>
      <a href={SHOP_URL} target="_blank" rel="noopener noreferrer"><h3>{product.name}</h3></a>
      <div className="sp">{product.spec}</div>
      <div className="ft">
        <span className="pr">£{product.price.toLocaleString()}<em>exc. VAT</em></span>
        <button
          className="add"
          onClick={() => addItem({ id: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image })}
          aria-label={`Add ${product.name} to cart`}
        >Add +</button>
      </div>
    </div>
  )
}
