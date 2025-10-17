# API Documentation & Page Data Requirements

## Table of Contents
1. [Authentication APIs](#authentication-apis)
2. [User Management APIs](#user-management-apis)
3. [Warehouse Management APIs](#warehouse-management-apis)
4. [Category Management APIs](#category-management-apis)
5. [Item Management APIs](#item-management-apis)
6. [Delivery Management APIs](#delivery-management-apis)
7. [Restock Request APIs](#restock-request-apis)
8. [Activity Log APIs](#activity-log-apis)
9. [Analytics APIs](#analytics-apis)
10. [Page Data Requirements](#page-data-requirements)

---

## Authentication APIs

### POST /api/auth/login
Login user and create session.

**Request Body:**
\`\`\`json
{
  "email": "string",
  "password": "string"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "string",
      "firstName": "string",
      "lastName": "string",
      "role": "super-admin | inventory-manager | delivery-officer",
      "assignedWarehouses": ["string"],
      "status": "active | inactive"
    },
    "token": "string"
  }
}
\`\`\`

### POST /api/auth/logout
Logout current user.

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Logged out successfully"
}
\`\`\`

### GET /api/auth/me
Get current authenticated user.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "role": "string",
    "assignedWarehouses": ["string"]
  }
}
\`\`\`

---

## User Management APIs

### GET /api/users
Get all users (Super Admin only).

**Query Parameters:**
- `role` (optional): Filter by role
- `status` (optional): Filter by status
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "string",
        "email": "string",
        "firstName": "string",
        "lastName": "string",
        "role": "string",
        "phone": "string",
        "status": "active | inactive",
        "assignedWarehouses": ["string"],
        "createdAt": "timestamp",
        "lastLogin": "timestamp"
      }
    ],
    "pagination": {
      "total": 0,
      "page": 1,
      "limit": 10,
      "totalPages": 0
    }
  }
}
\`\`\`

### POST /api/users
Create new user (Super Admin only).

**Request Body:**
\`\`\`json
{
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "super-admin | inventory-manager | delivery-officer",
  "phone": "string",
  "assignedWarehouses": ["string"]
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "string",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "role": "string"
  }
}
\`\`\`

### PUT /api/users/:id
Update user details.

**Request Body:**
\`\`\`json
{
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "status": "active | inactive",
  "assignedWarehouses": ["string"]
}
\`\`\`

### DELETE /api/users/:id
Delete user (Super Admin only).

---

## Warehouse Management APIs

### GET /api/warehouses
Get all warehouses.

**Query Parameters:**
- `status` (optional): Filter by status
- `userId` (optional): Filter by assigned user

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "code": "string",
      "name": "string",
      "location": "string",
      "capacity": 0,
      "currentOccupancy": 0,
      "status": "active | inactive | maintenance",
      "manager": {
        "id": "string",
        "name": "string"
      },
      "itemCount": 0,
      "lowStockCount": 0,
      "createdAt": "timestamp"
    }
  ]
}
\`\`\`

### GET /api/warehouses/:id
Get warehouse details.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": "string",
    "code": "string",
    "name": "string",
    "location": "string",
    "address": "string",
    "capacity": 0,
    "currentOccupancy": 0,
    "status": "string",
    "contactPerson": "string",
    "contactPhone": "string",
    "description": "string",
    "assignedManagers": [
      {
        "id": "string",
        "name": "string",
        "email": "string"
      }
    ],
    "statistics": {
      "totalItems": 0,
      "totalValue": 0,
      "lowStockItems": 0,
      "outOfStockItems": 0,
      "categoryBreakdown": [
        {
          "category": "string",
          "count": 0,
          "value": 0
        }
      ]
    }
  }
}
\`\`\`

### POST /api/warehouses
Create new warehouse (Super Admin only).

**Request Body:**
\`\`\`json
{
  "code": "string",
  "name": "string",
  "location": "string",
  "address": "string",
  "capacity": 0,
  "contactPerson": "string",
  "contactPhone": "string",
  "description": "string"
}
\`\`\`

### PUT /api/warehouses/:id
Update warehouse details.

**Request Body:**
\`\`\`json
{
  "name": "string",
  "location": "string",
  "address": "string",
  "capacity": 0,
  "status": "active | inactive | maintenance",
  "contactPerson": "string",
  "contactPhone": "string",
  "description": "string"
}
\`\`\`

### DELETE /api/warehouses/:id
Delete warehouse (Super Admin only).

---

## Category Management APIs

### GET /api/categories
Get all categories.

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "code": "string",
      "name": "string",
      "description": "string",
      "itemCount": 0,
      "createdAt": "timestamp"
    }
  ]
}
\`\`\`

### POST /api/categories
Create new category.

**Request Body:**
\`\`\`json
{
  "code": "string",
  "name": "string",
  "description": "string"
}
\`\`\`

### PUT /api/categories/:id
Update category.

### DELETE /api/categories/:id
Delete category.

---

## Item Management APIs

### GET /api/items
Get all items with filters.

**Query Parameters:**
- `warehouseId` (optional): Filter by warehouse
- `categoryId` (optional): Filter by category
- `status` (optional): Filter by status
- `search` (optional): Search by name or SKU
- `lowStock` (optional): Filter low stock items
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "string",
        "sku": "string",
        "name": "string",
        "description": "string",
        "category": {
          "id": "string",
          "name": "string",
          "code": "string"
        },
        "warehouse": {
          "id": "string",
          "name": "string",
          "code": "string"
        },
        "quantity": 0,
        "unit": "string",
        "minStockLevel": 0,
        "maxStockLevel": 0,
        "costPerUnit": 0,
        "totalValue": 0,
        "status": "in-stock | low-stock | out-of-stock",
        "location": "string",
        "supplier": "string",
        "lastRestocked": "timestamp",
        "expiryDate": "timestamp",
        "createdAt": "timestamp",
        "updatedAt": "timestamp"
      }
    ],
    "pagination": {
      "total": 0,
      "page": 1,
      "limit": 10,
      "totalPages": 0
    }
  }
}
\`\`\`

### GET /api/items/:id
Get item details.

### POST /api/items
Create new item.

**Request Body:**
\`\`\`json
{
  "sku": "string",
  "name": "string",
  "description": "string",
  "categoryId": "string",
  "warehouseId": "string",
  "quantity": 0,
  "unit": "string",
  "minStockLevel": 0,
  "maxStockLevel": 0,
  "costPerUnit": 0,
  "location": "string",
  "supplier": "string",
  "expiryDate": "timestamp"
}
\`\`\`

### PUT /api/items/:id
Update item details.

### DELETE /api/items/:id
Delete item.

### POST /api/items/:id/adjust-stock
Adjust item stock quantity.

**Request Body:**
\`\`\`json
{
  "adjustment": 0,
  "type": "add | remove | set",
  "reason": "string",
  "notes": "string"
}
\`\`\`

---

## Delivery Management APIs

### GET /api/deliveries
Get all deliveries.

**Query Parameters:**
- `status` (optional): Filter by status
- `warehouseId` (optional): Filter by warehouse
- `officerId` (optional): Filter by delivery officer
- `startDate` (optional): Filter by date range
- `endDate` (optional): Filter by date range

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "deliveryNumber": "string",
      "warehouse": {
        "id": "string",
        "name": "string"
      },
      "officer": {
        "id": "string",
        "name": "string"
      },
      "items": [
        {
          "itemId": "string",
          "itemName": "string",
          "quantity": 0,
          "unit": "string"
        }
      ],
      "destination": "string",
      "status": "pending | in-transit | delivered | cancelled",
      "priority": "low | medium | high | urgent",
      "scheduledDate": "timestamp",
      "deliveredDate": "timestamp",
      "notes": "string",
      "createdAt": "timestamp"
    }
  ]
}
\`\`\`

### GET /api/deliveries/:id
Get delivery details.

### POST /api/deliveries
Create new delivery.

**Request Body:**
\`\`\`json
{
  "warehouseId": "string",
  "officerId": "string",
  "items": [
    {
      "itemId": "string",
      "quantity": 0
    }
  ],
  "destination": "string",
  "priority": "low | medium | high | urgent",
  "scheduledDate": "timestamp",
  "notes": "string"
}
\`\`\`

### PUT /api/deliveries/:id/status
Update delivery status.

**Request Body:**
\`\`\`json
{
  "status": "pending | in-transit | delivered | cancelled",
  "notes": "string"
}
\`\`\`

---

## Restock Request APIs

### GET /api/restock-requests
Get all restock requests.

**Query Parameters:**
- `status` (optional): Filter by status
- `warehouseId` (optional): Filter by warehouse

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "item": {
        "id": "string",
        "name": "string",
        "sku": "string",
        "currentStock": 0,
        "minStockLevel": 0
      },
      "warehouse": {
        "id": "string",
        "name": "string"
      },
      "requestedBy": {
        "id": "string",
        "name": "string"
      },
      "requestedQuantity": 0,
      "approvedQuantity": 0,
      "status": "pending | approved | rejected | completed",
      "priority": "low | medium | high | urgent",
      "reason": "string",
      "notes": "string",
      "requestedAt": "timestamp",
      "approvedAt": "timestamp",
      "approvedBy": {
        "id": "string",
        "name": "string"
      }
    }
  ]
}
\`\`\`

### POST /api/restock-requests
Create restock request.

**Request Body:**
\`\`\`json
{
  "itemId": "string",
  "warehouseId": "string",
  "requestedQuantity": 0,
  "priority": "low | medium | high | urgent",
  "reason": "string",
  "notes": "string"
}
\`\`\`

### PUT /api/restock-requests/:id/approve
Approve restock request (Super Admin only).

**Request Body:**
\`\`\`json
{
  "approvedQuantity": 0,
  "notes": "string"
}
\`\`\`

### PUT /api/restock-requests/:id/reject
Reject restock request (Super Admin only).

**Request Body:**
\`\`\`json
{
  "reason": "string"
}
\`\`\`

---

## Activity Log APIs

### GET /api/activity-logs
Get activity logs.

**Query Parameters:**
- `userId` (optional): Filter by user
- `warehouseId` (optional): Filter by warehouse
- `action` (optional): Filter by action type
- `startDate` (optional): Filter by date range
- `endDate` (optional): Filter by date range
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": "string",
        "user": {
          "id": "string",
          "name": "string",
          "role": "string"
        },
        "action": "string",
        "entity": "string",
        "entityId": "string",
        "details": "string",
        "ipAddress": "string",
        "timestamp": "timestamp"
      }
    ],
    "pagination": {
      "total": 0,
      "page": 1,
      "limit": 50,
      "totalPages": 0
    }
  }
}
\`\`\`

---

## Analytics APIs

### GET /api/analytics/dashboard
Get dashboard analytics (Super Admin).

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "overview": {
      "totalWarehouses": 0,
      "totalItems": 0,
      "totalValue": 0,
      "lowStockItems": 0,
      "pendingDeliveries": 0,
      "activeUsers": 0
    },
    "categoryDistribution": [
      {
        "category": "string",
        "count": 0,
        "percentage": 0
      }
    ],
    "stockLevels": [
      {
        "warehouse": "string",
        "inStock": 0,
        "lowStock": 0,
        "outOfStock": 0
      }
    ],
    "deliveryStatus": [
      {
        "status": "string",
        "count": 0
      }
    ],
    "recentActivity": [
      {
        "user": "string",
        "action": "string",
        "timestamp": "timestamp"
      }
    ]
  }
}
\`\`\`

### GET /api/analytics/warehouse/:warehouseId
Get warehouse-specific analytics.

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "overview": {
      "totalItems": 0,
      "totalValue": 0,
      "capacity": 0,
      "occupancy": 0,
      "lowStockCount": 0,
      "outOfStockCount": 0
    },
    "categoryBreakdown": [
      {
        "category": "string",
        "itemCount": 0,
        "totalValue": 0,
        "percentage": 0
      }
    ],
    "stockTrends": [
      {
        "date": "string",
        "inStock": 0,
        "lowStock": 0,
        "outOfStock": 0
      }
    ],
    "topItems": [
      {
        "id": "string",
        "name": "string",
        "quantity": 0,
        "value": 0
      }
    ],
    "lowStockAlerts": [
      {
        "id": "string",
        "name": "string",
        "currentStock": 0,
        "minStock": 0,
        "deficit": 0
      }
    ]
  }
}
\`\`\`

### GET /api/analytics/deliveries
Get delivery analytics.

**Query Parameters:**
- `startDate` (optional): Filter by date range
- `endDate` (optional): Filter by date range
- `warehouseId` (optional): Filter by warehouse

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "summary": {
      "total": 0,
      "pending": 0,
      "inTransit": 0,
      "delivered": 0,
      "cancelled": 0
    },
    "dailyActivity": [
      {
        "date": "string",
        "deliveries": 0,
        "completed": 0
      }
    ],
    "byOfficer": [
      {
        "officer": "string",
        "total": 0,
        "completed": 0,
        "pending": 0
      }
    ]
  }
}
\`\`\`

---

## Page Data Requirements

### 1. Login Page (/)

**Required Data:**
- None (static page)

**API Calls:**
- POST /api/auth/login (on form submit)

**Data Flow:**
\`\`\`
User Input → POST /api/auth/login → Redirect to role-specific dashboard
\`\`\`

---

### 2. Super Admin Dashboard (/super-admin)

**Tab: Overview**

**Required Data:**
- Dashboard statistics
- Category distribution chart data
- Stock levels by warehouse
- Delivery status breakdown
- Pending approvals list
- Recent activity logs

**API Calls:**
\`\`\`
GET /api/analytics/dashboard
GET /api/restock-requests?status=pending
GET /api/activity-logs?limit=10
\`\`\`

**Tab: Warehouses**

**Required Data:**
- List of all warehouses with statistics
- Warehouse managers

**API Calls:**
\`\`\`
GET /api/warehouses
GET /api/users?role=inventory-manager
\`\`\`

**Tab: Users & Roles**

**Required Data:**
- List of all users
- Available warehouses for assignment

**API Calls:**
\`\`\`
GET /api/users
GET /api/warehouses
\`\`\`

**Actions:**
- Create warehouse: POST /api/warehouses
- Create user: POST /api/users
- Assign warehouse: PUT /api/users/:id
- Approve restock: PUT /api/restock-requests/:id/approve

---

### 3. Warehouse Overview (/inventory/[warehouseId])

**Required Data:**
- Warehouse details
- Warehouse statistics
- Category breakdown
- Stock trends chart data
- Low stock alerts
- Recent activity for this warehouse

**API Calls:**
\`\`\`
GET /api/warehouses/:warehouseId
GET /api/analytics/warehouse/:warehouseId
GET /api/items?warehouseId=:id&lowStock=true
GET /api/activity-logs?warehouseId=:id&limit=10
\`\`\`

**Actions:**
- Create category: POST /api/categories
- Request restock: POST /api/restock-requests

---

### 4. Warehouse Items Page (/inventory/[warehouseId]/items)

**Required Data:**
- List of all items in warehouse
- Categories for filtering
- Item statistics

**API Calls:**
\`\`\`
GET /api/items?warehouseId=:id&page=1&limit=20
GET /api/categories
GET /api/warehouses/:id
\`\`\`

**Actions:**
- Create item: POST /api/items
- Update item: PUT /api/items/:id
- Delete item: DELETE /api/items/:id
- Adjust stock: POST /api/items/:id/adjust-stock

**Search/Filter:**
\`\`\`
GET /api/items?warehouseId=:id&search=:query
GET /api/items?warehouseId=:id&categoryId=:categoryId
GET /api/items?warehouseId=:id&status=low-stock
\`\`\`

---

### 5. Delivery Officer Dashboard (/delivery-officer)

**Required Data:**
- Assigned deliveries
- Delivery statistics
- Daily activity chart
- Delivery guidelines

**API Calls:**
\`\`\`
GET /api/deliveries?officerId=:currentUserId
GET /api/analytics/deliveries?officerId=:currentUserId
\`\`\`

**Actions:**
- Update delivery status: PUT /api/deliveries/:id/status
- View delivery details: GET /api/deliveries/:id

---

## Error Response Format

All API endpoints follow a consistent error response format:

\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
\`\`\`

**Common Error Codes:**
- `UNAUTHORIZED`: User not authenticated
- `FORBIDDEN`: User lacks permission
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Invalid input data
- `CONFLICT`: Resource conflict (e.g., duplicate SKU)
- `SERVER_ERROR`: Internal server error

---

## Authentication

All API endpoints (except /api/auth/login) require authentication via JWT token.

**Header:**
\`\`\`
Authorization: Bearer <token>
\`\`\`

**Token Payload:**
\`\`\`json
{
  "userId": "string",
  "email": "string",
  "role": "string",
  "assignedWarehouses": ["string"],
  "iat": 0,
  "exp": 0
}
\`\`\`

---

## Rate Limiting

- Authentication endpoints: 5 requests per minute
- Read endpoints: 100 requests per minute
- Write endpoints: 30 requests per minute

---

## Pagination

All list endpoints support pagination with the following query parameters:

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

Response includes pagination metadata:
\`\`\`json
{
  "pagination": {
    "total": 0,
    "page": 1,
    "limit": 10,
    "totalPages": 0,
    "hasNext": false,
    "hasPrev": false
  }
}
