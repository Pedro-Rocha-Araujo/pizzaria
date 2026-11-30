
interface AuthUserProps {
  email: string,
  password: string
}

export class AuthUserService {
  auth( { email, password }: AuthUserProps) {
    return email
  } 
}