import { cookies } from "next/headers"

const COOKIE_NAME = "token"

export async function getToken():Promise<string | undefined> {
  const allCookies = await cookies()
  return allCookies.get(COOKIE_NAME)?.value
}

export async function setToken(token: string) {
  const allCookies = await cookies()
  return allCookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24,
    path: "/",
    sameSite: true,
    secure: process.env.NODE_ENV === "production",
    value: token
  })
}

export async function deleteToken() {
  const allCookies = await cookies()
  return allCookies.delete(COOKIE_NAME)
}