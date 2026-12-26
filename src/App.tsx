import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BasketPage from './pages/BasketPage'
import ProductPage from './pages/ProductPage' // <-- 1. Import qildik
import { useBasketStore } from './stores/useBasketStore'

export default function App() {
  const basketCount = useBasketStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  return (
    <BrowserRouter>
      <nav
        style={{
          display: 'flex',
          gap: '20px',
          padding: '16px 24px',
          borderBottom: '1px solid #ddd',
          fontFamily: 'sans-serif',
        }}
      >
        <Link to="/">Bosh sahifa</Link>
        <Link to="/basket">Savat ({basketCount})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/basket" element={<BasketPage />} />
        <Route path="/product/:id" element={<ProductPage />} /> {/* <-- 2. Yangi yo'l */}
      </Routes>
    </BrowserRouter>
  )
}