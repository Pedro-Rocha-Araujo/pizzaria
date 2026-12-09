'use server'

interface RegisterActionProps {
  name: string,
  email: string,
  password: string
}

export async function registerAction(
  prevState: { success: boolean, error: string } | null,
  formData: FormData
) {
  const name = formData.get("name")
  const email = formData.get("email")
  const password = formData.get("password")
  console.log(name, email, password)
  return { success: true, error: "" }
}