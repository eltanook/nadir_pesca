export interface Product {
  id: string
  name: string
  price: number
  image?: string
  additionalImages?: string[]
  category: "cañas" | "reels" | "señuelos" | "accesorios"
  description: string
  inStock: boolean
  benefits?: {
    shipping?: string
    warranty?: string
    warrantyTime?: string
  }
}

export interface Course {
  id: string
  slug: string
  name: string
  price: number
  image: string
  location: string
  season: string
  description: string
  duration: string
  level: "Inicial" | "Intermedio" | "Avanzado"
  available: boolean
}

export interface CartItem {
  id: string
  name: string
  price: number
  type: "product" | "course"
  quantity: number
}

export type { NavSection } from "./navigation"
