export interface AuthUser {
  email: string
  password: string
}

const USERS_KEY = 'orderAi_users'
const CURRENT_USER_KEY = 'orderAi_current_user'

function getStoredUsers(): AuthUser[] {
  if (typeof window === 'undefined') return []
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return []
  } catch {
    return []
  }
}

function saveStoredUsers(users: AuthUser[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(CURRENT_USER_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    if (parsed && parsed.email) return parsed
    return null
  } catch {
    return null
  }
}

export function setCurrentUser(user: AuthUser) {
  if (typeof window === 'undefined') return
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

export function logout() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CURRENT_USER_KEY)
}

export function signup(email: string, password: string): { success: true } | { success: false; error: string } {
  if (!email || !password) {
    return { success: false, error: 'Email and password are required' }
  }

  const users = getStoredUsers()
  const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase())
  if (exists) {
    return { success: false, error: 'Email already registered' }
  }

  const newUser = { email: email.toLowerCase(), password }
  users.push(newUser)
  saveStoredUsers(users)
  setCurrentUser(newUser)

  return { success: true }
}

export function login(email: string, password: string): { success: true } | { success: false; error: string } {
  if (!email || !password) {
    return { success: false, error: 'Email and password are required' }
  }

  const users = getStoredUsers()
  const matched = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
  if (!matched) {
    return { success: false, error: 'User does not exist' }
  }

  if (matched.password !== password) {
    return { success: false, error: 'Incorrect password' }
  }

  setCurrentUser(matched)
  return { success: true }
}
