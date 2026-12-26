export interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  description?: string
  brand?: string
  rating?: number
  stock?: number
}

export interface BasketItem extends Product {
  quantity: number
}