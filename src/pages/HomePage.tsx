import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useBasketStore } from '../stores/useBasketStore'
import type { Product } from '../types/product'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [search, setSearch] = useState<string>('') // <-- 1. Qidiruv holati
  const addToBasket = useBasketStore((state) => state.addToBasket)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('https://dummyjson.com/products?limit=12')
        const data: { products: Product[] } = await res.json()
        setProducts(data.products)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // 2. Mahsulotlarni qidiruv matni bo'yicha filtrlash
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.trim().toLowerCase()),
  )

  if (loading) return <p style={{ padding: '24px' }}>Yuklanmoqda...</p>

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      {/* 3. Qidiruv inputi */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Mahsulot qidirish..."
        style={{
          padding: '10px 14px',
          width: '300px',
          marginBottom: '20px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />

      {filteredProducts.length === 0 ? (
        <p>Hech narsa topilmadi.</p>
      ) : (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} onAdd={addToBasket} />
          ))}
        </div>
      )}
    </div>
  )
}