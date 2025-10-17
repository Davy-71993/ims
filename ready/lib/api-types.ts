// API Request and Response Types

// ============================================================================
// Authentication Types
// ============================================================================

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  data: {
    user: User
    token: string
  }
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "super-admin" | "inventory-manager" | "delivery-officer"
  phone?: string
  status: "active" | "inactive"
  assignedWarehouses: string[]
  createdAt: string
  lastLogin?: string
}

// ============================================================================
// Warehouse Types
// ============================================================================

export interface Warehouse {
  id: string
  code: string
  name: string
  location: string
  address?: string
  capacity: number
  currentOccupancy: number
  status: "active" | "inactive" | "maintenance"
  contactPerson?: string
  contactPhone?: string
  description?: string
  manager?: {
    id: string
    name: string
  }
  itemCount?: number
  lowStockCount?: number
  createdAt: string
}

export interface WarehouseDetails extends Warehouse {
  assignedManagers: Array<{
    id: string
    name: string
    email: string
  }>
  statistics: {
    totalItems: number
    totalValue: number
    lowStockItems: number
    outOfStockItems: number
    categoryBreakdown: Array<{
      category: string
      count: number
      value: number
    }>
  }
}

export interface CreateWarehouseRequest {
  code: string
  name: string
  location: string
  address?: string
  capacity: number
  contactPerson?: string
  contactPhone?: string
  description?: string
}

export interface UpdateWarehouseRequest {
  name?: string
  location?: string
  address?: string
  capacity?: number
  status?: "active" | "inactive" | "maintenance"
  contactPerson?: string
  contactPhone?: string
  description?: string
}

// ============================================================================
// Category Types
// ============================================================================

export interface Category {
  id: string
  code: string
  name: string
  description?: string
  itemCount: number
  createdAt: string
}

export interface CreateCategoryRequest {
  code: string
  name: string
  description?: string
}

// ============================================================================
// Item Types
// ============================================================================

export interface Item {
  id: string
  sku: string
  name: string
  description?: string
  category: {
    id: string
    name: string
    code: string
  }
  warehouse: {
    id: string
    name: string
    code: string
  }
  quantity: number
  unit: string
  minStockLevel: number
  maxStockLevel?: number
  costPerUnit: number
  totalValue: number
  status: "in-stock" | "low-stock" | "out-of-stock"
  location?: string
  supplier?: string
  lastRestocked?: string
  expiryDate?: string
  createdAt: string
  updatedAt: string
}

export interface CreateItemRequest {
  sku: string
  name: string
  description?: string
  categoryId: string
  warehouseId: string
  quantity: number
  unit: string
  minStockLevel: number
  maxStockLevel?: number
  costPerUnit: number
  location?: string
  supplier?: string
  expiryDate?: string
}

export interface UpdateItemRequest {
  name?: string
  description?: string
  categoryId?: string
  quantity?: number
  unit?: string
  minStockLevel?: number
  maxStockLevel?: number
  costPerUnit?: number
  location?: string
  supplier?: string
  expiryDate?: string
}

export interface AdjustStockRequest {
  adjustment: number
  type: "add" | "remove" | "set"
  reason: string
  notes?: string
}

export interface ItemsListResponse {
  success: boolean
  data: {
    items: Item[]
    pagination: PaginationMeta
  }
}

// ============================================================================
// Delivery Types
// ============================================================================

export interface Delivery {
  id: string
  deliveryNumber: string
  warehouse: {
    id: string
    name: string
  }
  officer: {
    id: string
    name: string
  }
  items: Array<{
    itemId: string
    itemName: string
    quantity: number
    unit: string
  }>
  destination: string
  status: "pending" | "in-transit" | "delivered" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  scheduledDate: string
  deliveredDate?: string
  notes?: string
  createdAt: string
}

export interface CreateDeliveryRequest {
  warehouseId: string
  officerId: string
  items: Array<{
    itemId: string
    quantity: number
  }>
  destination: string
  priority: "low" | "medium" | "high" | "urgent"
  scheduledDate: string
  notes?: string
}

export interface UpdateDeliveryStatusRequest {
  status: "pending" | "in-transit" | "delivered" | "cancelled"
  notes?: string
}

// ============================================================================
// Restock Request Types
// ============================================================================

export interface RestockRequest {
  id: string
  item: {
    id: string
    name: string
    sku: string
    currentStock: number
    minStockLevel: number
  }
  warehouse: {
    id: string
    name: string
  }
  requestedBy: {
    id: string
    name: string
  }
  requestedQuantity: number
  approvedQuantity?: number
  status: "pending" | "approved" | "rejected" | "completed"
  priority: "low" | "medium" | "high" | "urgent"
  reason: string
  notes?: string
  requestedAt: string
  approvedAt?: string
  approvedBy?: {
    id: string
    name: string
  }
}

export interface CreateRestockRequest {
  itemId: string
  warehouseId: string
  requestedQuantity: number
  priority: "low" | "medium" | "high" | "urgent"
  reason: string
  notes?: string
}

export interface ApproveRestockRequest {
  approvedQuantity: number
  notes?: string
}

export interface RejectRestockRequest {
  reason: string
}

// ============================================================================
// Activity Log Types
// ============================================================================

export interface ActivityLog {
  id: string
  user: {
    id: string
    name: string
    role: string
  }
  action: string
  entity: string
  entityId: string
  details: string
  ipAddress?: string
  timestamp: string
}

export interface ActivityLogsResponse {
  success: boolean
  data: {
    logs: ActivityLog[]
    pagination: PaginationMeta
  }
}

// ============================================================================
// Analytics Types
// ============================================================================

export interface DashboardAnalytics {
  overview: {
    totalWarehouses: number
    totalItems: number
    totalValue: number
    lowStockItems: number
    pendingDeliveries: number
    activeUsers: number
  }
  categoryDistribution: Array<{
    category: string
    count: number
    percentage: number
  }>
  stockLevels: Array<{
    warehouse: string
    inStock: number
    lowStock: number
    outOfStock: number
  }>
  deliveryStatus: Array<{
    status: string
    count: number
  }>
  recentActivity: Array<{
    user: string
    action: string
    timestamp: string
  }>
}

export interface WarehouseAnalytics {
  overview: {
    totalItems: number
    totalValue: number
    capacity: number
    occupancy: number
    lowStockCount: number
    outOfStockCount: number
  }
  categoryBreakdown: Array<{
    category: string
    itemCount: number
    totalValue: number
    percentage: number
  }>
  stockTrends: Array<{
    date: string
    inStock: number
    lowStock: number
    outOfStock: number
  }>
  topItems: Array<{
    id: string
    name: string
    quantity: number
    value: number
  }>
  lowStockAlerts: Array<{
    id: string
    name: string
    currentStock: number
    minStock: number
    deficit: number
  }>
}

export interface DeliveryAnalytics {
  summary: {
    total: number
    pending: number
    inTransit: number
    delivered: number
    cancelled: number
  }
  dailyActivity: Array<{
    date: string
    deliveries: number
    completed: number
  }>
  byOfficer: Array<{
    officer: string
    total: number
    completed: number
    pending: number
  }>
}

// ============================================================================
// User Management Types
// ============================================================================

export interface CreateUserRequest {
  email: string
  password: string
  firstName: string
  lastName: string
  role: "super-admin" | "inventory-manager" | "delivery-officer"
  phone?: string
  assignedWarehouses?: string[]
}

export interface UpdateUserRequest {
  firstName?: string
  lastName?: string
  phone?: string
  status?: "active" | "inactive"
  assignedWarehouses?: string[]
}

export interface UsersListResponse {
  success: boolean
  data: {
    users: User[]
    pagination: PaginationMeta
  }
}

// ============================================================================
// Common Types
// ============================================================================

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext?: boolean
  hasPrev?: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
}

export interface ApiError {
  code: string
  message: string
  details?: any
}

// ============================================================================
// Query Parameters Types
// ============================================================================

export interface ItemsQueryParams {
  warehouseId?: string
  categoryId?: string
  status?: "in-stock" | "low-stock" | "out-of-stock"
  search?: string
  lowStock?: boolean
  page?: number
  limit?: number
}

export interface DeliveriesQueryParams {
  status?: "pending" | "in-transit" | "delivered" | "cancelled"
  warehouseId?: string
  officerId?: string
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

export interface UsersQueryParams {
  role?: "super-admin" | "inventory-manager" | "delivery-officer"
  status?: "active" | "inactive"
  page?: number
  limit?: number
}

export interface ActivityLogsQueryParams {
  userId?: string
  warehouseId?: string
  action?: string
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

export interface WarehousesQueryParams {
  status?: "active" | "inactive" | "maintenance"
  userId?: string
}
