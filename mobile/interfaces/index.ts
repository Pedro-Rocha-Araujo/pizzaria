export interface User {
  id: string,
  name: string,
  email: string,
  role: "ADMIN" | "STAFF",
}

export interface Category {
  id: string,
  name: string
  createdAt: string,
  updatedAt: string
}

export interface Product {
  id: string,
  name: string,
  price: number,
  description: string,
  category_id: string,
  disabled: boolean,
  category: Category,
  banner: string,
  createdAt: string,
  updatedAt: string,
}

export interface Item {
  id: string,
  amount: number,
  order_id: string,
  product: Product,
  product_id: string
  createdAt: string,
  updatedAt: string
}

export interface Order {
  id: string,
  table: number,
  name?: string,
  status: boolean,
  draft: boolean,
  items?: Item[]
  createdAt: string,
  updatedAt: string
}

export interface LoginResponse {
  id: string,
  name: string,
  email: string,
  role: "ADMIN" | "STAFF",
  token: string
}