export type UserRole = "super-admin" | "inventory-manager" | "delivery-officer"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

// Dummy users for demonstration
export const DEMO_USERS: User[] = [
  {
    id: "1",
    name: "Colonel James Mitchell",
    email: "j.mitchell@barracks.mil",
    role: "super-admin",
  },
  {
    id: "2",
    name: "Captain Sarah Chen",
    email: "s.chen@barracks.mil",
    role: "inventory-manager",
  },
  {
    id: "3",
    name: "Lieutenant Marcus Johnson",
    email: "m.johnson@barracks.mil",
    role: "delivery-officer",
  },
]

export function getUserByRole(role: UserRole): User {
  return DEMO_USERS.find((user) => user.role === role) || DEMO_USERS[0]
}
