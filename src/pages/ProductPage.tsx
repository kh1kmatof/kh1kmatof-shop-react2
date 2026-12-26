import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useBasketStore } from '../stores/useBasketStore'
import type { Product } from '../types/product'

export default function ProductPage() {
  // URL dagi :id ni olamiz (Vue'dagi useRoute().params.id o'rniga)
  const { id } = useParams()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const addToBasket = useBasketStore((state) => state.addToBasket)

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        if (!res.ok) throw new Error('Mahsulot topilmadi')
        const data: Product = await res.json()
        setProduct(data)
      } catch {
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id]) // <-- id o'zgarsa, qayta yuklanadi

  if (loading) return <p style={{ padding: '24px' }}>Yuklanmoqda...</p>
  if (!product) return <p style={{ padding: '24px' }}>Mahsulot topilmadi.</p>

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <Link to="/">← Orqaga</Link>

      <div style={{ marginTop: '20px' }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ width: '280px', borderRadius: '10px' }}
        />
        <h1 style={{ marginTop: '16px' }}>{product.title}</h1>
        {product.brand && <p>Brend: <b>{product.brand}</b></p>}
        {product.rating && <p>Reyting: ★ {product.rating}</p>}
        <p style={{ margin: '12px 0', color: '#444' }}>{product.description}</p>
        <h2>${product.price}</h2>

        <button
          onClick={() => addToBasket(product)}
          style={{ marginTop: '12px', padding: '10px 20px', cursor: 'pointer' }}
        >
          Savatga qo‘shish
        </button>
      </div>
    </div>
  )
}