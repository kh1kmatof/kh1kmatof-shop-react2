import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  onAdd: (product: Product) => void
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '10px',
        padding: '12px',
        width: '200px',
      }}
    >
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: '100%',
            height: '120px',
            objectFit: 'cover',
            borderRadius: '6px',
          }}
        />
        <h3 style={{ fontSize: '16px', margin: '10px 0 6px' }}>
          {product.title}
        </h3>
      </Link>

      <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>${product.price}</p>
      <button
        onClick={() => onAdd(product)}
        style={{ padding: '6px 12px', cursor: 'pointer' }}
      >
        Savatga qo‘shish
      </button>
    </div>
  )
}