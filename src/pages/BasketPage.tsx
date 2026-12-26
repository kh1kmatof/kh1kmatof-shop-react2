import { useBasketStore } from '../stores/useBasketStore'

export default function BasketPage() {
  const items = useBasketStore((state) => state.items)
  const increaseQty = useBasketStore((state) => state.increaseQty)
  const decreaseQty = useBasketStore((state) => state.decreaseQty)
  const removeFromBasket = useBasketStore((state) => state.removeFromBasket)
  const clearBasket = useBasketStore((state) => state.clearBasket)

  // Umumiy summani hisoblash
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Savat ({items.length} xil mahsulot)</h1>

      {items.length === 0 ? (
        <p style={{ marginTop: '12px' }}>Savat hozircha bo‘sh.</p>
      ) : (
        <>
          <ul style={{ marginTop: '16px', listStyle: 'none', padding: 0 }}>
            {items.map((item) => (
              <li
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px',
                }}
              >
                <span style={{ minWidth: '200px' }}>{item.title}</span>

                <button onClick={() => decreaseQty(item.id)}>−</button>
                <b>{item.quantity}</b>
                <button onClick={() => increaseQty(item.id)}>+</button>

                <span style={{ minWidth: '80px' }}>
                  <b>${(item.price * item.quantity).toFixed(2)}</b>
                </span>

                <button onClick={() => removeFromBasket(item.id)}>O‘chirish</button>
              </li>
            ))}
          </ul>

          <h2 style={{ marginTop: '20px' }}>
            Jami summa: ${totalPrice.toFixed(2)}
          </h2>

          <button onClick={clearBasket} style={{ marginTop: '12px' }}>
            Savatni tozalash
          </button>
        </>
      )}
    </div>
  )
}