import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, BasketItem } from '../types/product'

interface BasketStore {
  items: BasketItem[]
  addToBasket: (product: Product) => void
  increaseQty: (id: number) => void
  decreaseQty: (id: number) => void
  removeFromBasket: (id: number) => void
  clearBasket: () => void
}

export const useBasketStore = create<BasketStore>()(
  persist(
    (set) => ({
      items: [],

      addToBasket: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === product.id)

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            }
          }

          return {
            items: [...state.items, { ...product, quantity: 1 }],
          }
        }),

      increaseQty: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        })),

      decreaseQty: (id) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === id)
          if (!existing) return state

          if (existing.quantity > 1) {
            return {
              items: state.items.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
              ),
            }
          }

          return {
            items: state.items.filter((item) => item.id !== id),
          }
        }),

      removeFromBasket: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clearBasket: () => set({ items: [] }),
    }),
    {
      name: 'market_basket',
    },
  ),
)