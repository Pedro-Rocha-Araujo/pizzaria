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