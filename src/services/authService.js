import db from './databaseService'
import { users as mockUsers } from '../mock/data'

const USERS_KEY = 'users'
const CURRENT_KEY = 'currentUser'

if (!db.get(USERS_KEY).length) {
  db.save(USERS_KEY, mockUsers)
}

export function register(email, password, fullName) {
  const users = db.get(USERS_KEY)
  const user = {
    id: Date.now(),
    email,
    password,
    fullName,
    role: 'STUDENT'
  }
  users.push(user)
  db.update(USERS_KEY, users)
}

export function login(email, password) {
  const users = db.get(USERS_KEY)
  const user = users.find(u => u.email === email && u.password === password)
  if (user) {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(user))
    return true
  }
  return false
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_KEY))
}

export function logout() {
  localStorage.removeItem(CURRENT_KEY)
}
