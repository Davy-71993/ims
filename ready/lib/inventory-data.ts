export type ItemCategory = "food" | "fuel" | "machinery" | "vehicle-parts" | "tools" | "other"

export interface InventoryItem {
  id: string
  name: string
  category: ItemCategory
  quantity: number
  unit: string
  minStock: number
  location: string
  lastUpdated: string
  status: "in-stock" | "low-stock" | "out-of-stock"
  supplier?: string
  cost: number
}

export interface DeliveryRequest {
  id: string
  itemId: string
  itemName: string
  quantity: number
  requestedBy: string
  requestedDate: string
  status: "pending" | "approved" | "in-transit" | "delivered" | "rejected"
  deliveryOfficer?: string
  notes?: string
}

export interface ActivityLog {
  id: string
  action: string
  user: string
  timestamp: string
  details: string
}

export interface Warehouse {
  id: string
  name: string
  location: string
  capacity: number
  currentUtilization: number
  manager?: string
  status: "active" | "inactive" | "maintenance"
  createdDate: string
}

export interface User {
  id: string
  name: string
  email: string
  role: "super-admin" | "inventory-manager" | "delivery-officer"
  assignedWarehouse?: string
  status: "active" | "inactive"
  createdDate: string
  lastLogin?: string
}

export const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: "INV-001",
    name: "Rice (Long Grain)",
    category: "food",
    quantity: 2500,
    unit: "kg",
    minStock: 1000,
    location: "Warehouse A - Section 1",
    lastUpdated: "2025-10-15",
    status: "in-stock",
    supplier: "National Food Supplies",
    cost: 2.5,
  },
  {
    id: "INV-002",
    name: "Diesel Fuel",
    category: "fuel",
    quantity: 450,
    unit: "liters",
    minStock: 500,
    location: "Fuel Depot B",
    lastUpdated: "2025-10-16",
    status: "low-stock",
    supplier: "Energy Corp",
    cost: 1.8,
  },
  {
    id: "INV-003",
    name: "Generator (5KW)",
    category: "machinery",
    quantity: 8,
    unit: "units",
    minStock: 5,
    location: "Equipment Storage C",
    lastUpdated: "2025-10-14",
    status: "in-stock",
    supplier: "Industrial Equipment Ltd",
    cost: 1200,
  },
  {
    id: "INV-004",
    name: "Brake Pads (Heavy Duty)",
    category: "vehicle-parts",
    quantity: 24,
    unit: "sets",
    minStock: 20,
    location: "Vehicle Maintenance D",
    lastUpdated: "2025-10-17",
    status: "in-stock",
    supplier: "Auto Parts Direct",
    cost: 85,
  },
  {
    id: "INV-005",
    name: "Power Drill Set",
    category: "tools",
    quantity: 15,
    unit: "sets",
    minStock: 10,
    location: "Tool Room E",
    lastUpdated: "2025-10-13",
    status: "in-stock",
    supplier: "Professional Tools Inc",
    cost: 250,
  },
  {
    id: "INV-006",
    name: "Canned Vegetables",
    category: "food",
    quantity: 800,
    unit: "cans",
    minStock: 500,
    location: "Warehouse A - Section 2",
    lastUpdated: "2025-10-16",
    status: "in-stock",
    supplier: "National Food Supplies",
    cost: 1.2,
  },
  {
    id: "INV-007",
    name: "Gasoline (Premium)",
    category: "fuel",
    quantity: 150,
    unit: "liters",
    minStock: 300,
    location: "Fuel Depot B",
    lastUpdated: "2025-10-17",
    status: "low-stock",
    supplier: "Energy Corp",
    cost: 2.1,
  },
  {
    id: "INV-008",
    name: "Welding Machine",
    category: "machinery",
    quantity: 3,
    unit: "units",
    minStock: 2,
    location: "Workshop F",
    lastUpdated: "2025-10-12",
    status: "in-stock",
    supplier: "Industrial Equipment Ltd",
    cost: 850,
  },
  {
    id: "INV-009",
    name: "Oil Filter",
    category: "vehicle-parts",
    quantity: 5,
    unit: "units",
    minStock: 15,
    location: "Vehicle Maintenance D",
    lastUpdated: "2025-10-17",
    status: "low-stock",
    supplier: "Auto Parts Direct",
    cost: 12,
  },
  {
    id: "INV-010",
    name: "Wrench Set (Metric)",
    category: "tools",
    quantity: 22,
    unit: "sets",
    minStock: 15,
    location: "Tool Room E",
    lastUpdated: "2025-10-15",
    status: "in-stock",
    supplier: "Professional Tools Inc",
    cost: 120,
  },
]

export const DELIVERY_REQUESTS: DeliveryRequest[] = [
  {
    id: "DEL-001",
    itemId: "INV-002",
    itemName: "Diesel Fuel",
    quantity: 500,
    requestedBy: "Captain Sarah Chen",
    requestedDate: "2025-10-16",
    status: "approved",
    deliveryOfficer: "Lieutenant Marcus Johnson",
    notes: "Urgent: Low stock alert",
  },
  {
    id: "DEL-002",
    itemId: "INV-009",
    itemName: "Oil Filter",
    quantity: 20,
    requestedBy: "Captain Sarah Chen",
    requestedDate: "2025-10-17",
    status: "pending",
    notes: "Regular restock",
  },
  {
    id: "DEL-003",
    itemId: "INV-001",
    itemName: "Rice (Long Grain)",
    quantity: 1000,
    requestedBy: "Captain Sarah Chen",
    requestedDate: "2025-10-15",
    status: "delivered",
    deliveryOfficer: "Lieutenant Marcus Johnson",
    notes: "Monthly supply",
  },
  {
    id: "DEL-004",
    itemId: "INV-007",
    itemName: "Gasoline (Premium)",
    quantity: 300,
    requestedBy: "Captain Sarah Chen",
    requestedDate: "2025-10-17",
    status: "in-transit",
    deliveryOfficer: "Lieutenant Marcus Johnson",
    notes: "Low stock replenishment",
  },
]

export const ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "LOG-001",
    action: "Stock Updated",
    user: "Captain Sarah Chen",
    timestamp: "2025-10-17 14:30",
    details: "Updated Diesel Fuel quantity to 450 liters",
  },
  {
    id: "LOG-002",
    action: "Delivery Approved",
    user: "Colonel James Mitchell",
    timestamp: "2025-10-17 13:15",
    details: "Approved delivery request DEL-001 for Diesel Fuel",
  },
  {
    id: "LOG-003",
    action: "Delivery Completed",
    user: "Lieutenant Marcus Johnson",
    timestamp: "2025-10-17 11:45",
    details: "Delivered 1000 kg of Rice (Long Grain)",
  },
  {
    id: "LOG-004",
    action: "New Item Added",
    user: "Captain Sarah Chen",
    timestamp: "2025-10-16 16:20",
    details: "Added Canned Vegetables to inventory",
  },
  {
    id: "LOG-005",
    action: "Delivery Request Created",
    user: "Captain Sarah Chen",
    timestamp: "2025-10-16 10:00",
    details: "Created delivery request for Diesel Fuel - 500 liters",
  },
]

export const WAREHOUSES: Warehouse[] = [
  {
    id: "WH-001",
    name: "Warehouse A",
    location: "North Wing, Building 12",
    capacity: 5000,
    currentUtilization: 3200,
    manager: "USR-002",
    status: "active",
    createdDate: "2024-01-15",
  },
  {
    id: "WH-002",
    name: "Fuel Depot B",
    location: "East Compound, Sector 5",
    capacity: 2000,
    currentUtilization: 600,
    manager: "USR-002",
    status: "active",
    createdDate: "2024-02-20",
  },
  {
    id: "WH-003",
    name: "Equipment Storage C",
    location: "South Wing, Building 8",
    capacity: 3000,
    currentUtilization: 1800,
    status: "active",
    createdDate: "2024-03-10",
  },
]

export const USERS: User[] = [
  {
    id: "USR-001",
    name: "Colonel James Mitchell",
    email: "j.mitchell@institution.mil",
    role: "super-admin",
    status: "active",
    createdDate: "2024-01-01",
    lastLogin: "2025-10-17 14:30",
  },
  {
    id: "USR-002",
    name: "Captain Sarah Chen",
    email: "s.chen@institution.mil",
    role: "inventory-manager",
    assignedWarehouse: "WH-001",
    status: "active",
    createdDate: "2024-01-15",
    lastLogin: "2025-10-17 13:45",
  },
  {
    id: "USR-003",
    name: "Lieutenant Marcus Johnson",
    email: "m.johnson@institution.mil",
    role: "delivery-officer",
    status: "active",
    createdDate: "2024-02-01",
    lastLogin: "2025-10-17 12:20",
  },
]

// Helper functions
export function getItemById(id: string): InventoryItem | undefined {
  return INVENTORY_ITEMS.find((item) => item.id === id)
}

export function getItemsByCategory(category: ItemCategory): InventoryItem[] {
  return INVENTORY_ITEMS.filter((item) => item.category === category)
}

export function getLowStockItems(): InventoryItem[] {
  return INVENTORY_ITEMS.filter((item) => item.status === "low-stock" || item.status === "out-of-stock")
}

export function getDeliveryRequestsByStatus(status: DeliveryRequest["status"]): DeliveryRequest[] {
  return DELIVERY_REQUESTS.filter((req) => req.status === status)
}

export function getWarehouseById(id: string): Warehouse | undefined {
  return WAREHOUSES.find((wh) => wh.id === id)
}

export function getUserById(id: string): User | undefined {
  return USERS.find((user) => user.id === id)
}

export function getUsersByRole(role: User["role"]): User[] {
  return USERS.filter((user) => user.role === role)
}

export function getWarehousesByManager(managerId: string): Warehouse[] {
  return WAREHOUSES.filter((wh) => wh.manager === managerId)
}
