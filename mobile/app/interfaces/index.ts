export interface User {
  id: string,
  name: string,
  email: string,
  role: "ADMIN" | "STAFF",
}

export interface LoginResponse {
  id: string,
  name: string,
  email: string,
  role: "ADMIN" | "STAFF",
  token: string
}