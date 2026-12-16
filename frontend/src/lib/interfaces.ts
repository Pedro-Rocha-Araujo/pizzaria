export interface CategoryInterface {
  id: string,
  name: string,
  createdAt: Date
}

export interface ProductInterface {
  id: string,
  name: string,
  price: number,
  description: string,
  banner: FileList,
  category: CategoryInterface,
  category_id: string,
  disabled: boolean
}

export interface ListProductInterface {
  id: string,
  name: string,
  price: number,
  description: string,
  banner: string,
  category: CategoryInterface,
  category_id: string,
  disabled: boolean
}

export interface ItemsInterface {
  id: string,
  amount: number,
  product: {
    id: string,
    name: string,
    price: number,
    description: string,
    banner: string
  }
}

export interface OrderInterface {
  id: string,
  table: number,
  name: string,
  status: boolean,
  draft: boolean,
  createdAt: string,
  items: ItemsInterface[]
}