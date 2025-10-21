export interface AuthUser {
  id: string
  email: string
  fullName?: string
  role?: string
}

export interface AuthResponse {
  token: string
  user: AuthUser
}

export interface AuthError {
  message: string
  code?: string
}