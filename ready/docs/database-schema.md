# Database Schema - Inventory Management System

## Overview
This document outlines the complete database schema for the Inventory Management System, designed to support multi-warehouse inventory tracking, user role management, and delivery operations.

## Entity Relationship Diagram

\`\`\`
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│    Users    │────────<│ User_Warehouse│>────────│ Warehouses  │
└─────────────┘         └──────────────┘         └─────────────┘
      │                                                  │
      │                                                  │
      │ created_by                                       │ warehouse_id
      │                                                  │
      ▼                                                  ▼
┌─────────────┐                                   ┌─────────────┐
│ Activities  │                                   │    Items    │
└─────────────┘                                   └─────────────┘
      ▲                                                  │
      │                                                  │
      │ (tracks all actions)                             │ item_id
      │                                                  │
      │                                                  ▼
      │                                            ┌─────────────┐
      │                                            │ Categories  │
      │                                            └─────────────┘
      │                                                  
      │                                                  
┌─────────────┐         ┌──────────────┐         
│ Deliveries  │────────<│Delivery_Items│         
└─────────────┘         └──────────────┘         
      │                       │
      │                       └──> item_id (FK to Items)
      │
      └──> assigned_to (FK to Users)
      └──> warehouse_id (FK to Warehouses)

┌──────────────────┐
│ Restock_Requests │
└──────────────────┘
      │
      ├──> item_id (FK to Items)
      ├──> requested_by (FK to Users)
      └──> approved_by (FK to Users)
\`\`\`

## Tables

### 1. users
Stores all system users with their roles and authentication details.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique user identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email address |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password |
| first_name | VARCHAR(100) | NOT NULL | User's first name |
| last_name | VARCHAR(100) | NOT NULL | User's last name |
| role | ENUM | NOT NULL | 'super_admin', 'inventory_manager', 'delivery_officer' |
| phone | VARCHAR(20) | | Contact phone number |
| status | ENUM | DEFAULT 'active' | 'active', 'inactive', 'suspended' |
| created_at | TIMESTAMP | DEFAULT NOW() | Account creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |
| last_login | TIMESTAMP | | Last login timestamp |

**Indexes:**
- `idx_users_email` on (email)
- `idx_users_role` on (role)
- `idx_users_status` on (status)

---

### 2. warehouses
Stores warehouse/storage facility information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique warehouse identifier |
| code | VARCHAR(50) | UNIQUE, NOT NULL | Warehouse code (e.g., WH-001) |
| name | VARCHAR(255) | NOT NULL | Warehouse name |
| location | VARCHAR(255) | NOT NULL | Physical address |
| capacity | INTEGER | NOT NULL | Maximum storage capacity |
| current_utilization | INTEGER | DEFAULT 0 | Current items stored |
| status | ENUM | DEFAULT 'active' | 'active', 'inactive', 'maintenance' |
| manager_id | UUID | FK(users.id) | Primary manager |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |

**Indexes:**
- `idx_warehouses_code` on (code)
- `idx_warehouses_status` on (status)
- `idx_warehouses_manager` on (manager_id)

---

### 3. user_warehouse_assignments
Many-to-many relationship between users and warehouses.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique assignment identifier |
| user_id | UUID | FK(users.id), NOT NULL | User reference |
| warehouse_id | UUID | FK(warehouses.id), NOT NULL | Warehouse reference |
| assigned_at | TIMESTAMP | DEFAULT NOW() | Assignment timestamp |
| assigned_by | UUID | FK(users.id) | Who made the assignment |

**Indexes:**
- `idx_user_warehouse_user` on (user_id)
- `idx_user_warehouse_warehouse` on (warehouse_id)
- `unique_user_warehouse` UNIQUE on (user_id, warehouse_id)

---

### 4. categories
Stores item categories for classification.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique category identifier |
| code | VARCHAR(50) | UNIQUE, NOT NULL | Category code (e.g., FOOD) |
| name | VARCHAR(100) | NOT NULL | Category name |
| description | TEXT | | Category description |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| created_by | UUID | FK(users.id) | Creator reference |

**Indexes:**
- `idx_categories_code` on (code)

---

### 5. items
Stores inventory items with their details.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique item identifier |
| sku | VARCHAR(100) | UNIQUE, NOT NULL | Stock keeping unit |
| name | VARCHAR(255) | NOT NULL | Item name |
| description | TEXT | | Item description |
| category_id | UUID | FK(categories.id), NOT NULL | Category reference |
| warehouse_id | UUID | FK(warehouses.id), NOT NULL | Warehouse location |
| quantity | INTEGER | DEFAULT 0, NOT NULL | Current quantity |
| unit | VARCHAR(50) | NOT NULL | Unit of measurement (kg, liters, pieces) |
| min_stock_level | INTEGER | DEFAULT 0 | Minimum stock threshold |
| max_stock_level | INTEGER | | Maximum stock capacity |
| cost_per_unit | DECIMAL(10,2) | | Cost per unit |
| supplier | VARCHAR(255) | | Supplier name |
| status | ENUM | DEFAULT 'active' | 'active', 'low_stock', 'out_of_stock', 'discontinued' |
| last_restocked | TIMESTAMP | | Last restock date |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |
| created_by | UUID | FK(users.id) | Creator reference |

**Indexes:**
- `idx_items_sku` on (sku)
- `idx_items_category` on (category_id)
- `idx_items_warehouse` on (warehouse_id)
- `idx_items_status` on (status)
- `idx_items_quantity` on (quantity) -- for low stock queries

---

### 6. deliveries
Tracks delivery orders and shipments.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique delivery identifier |
| delivery_number | VARCHAR(50) | UNIQUE, NOT NULL | Delivery tracking number |
| warehouse_id | UUID | FK(warehouses.id), NOT NULL | Source warehouse |
| destination | VARCHAR(255) | NOT NULL | Delivery destination |
| assigned_to | UUID | FK(users.id) | Delivery officer assigned |
| status | ENUM | DEFAULT 'pending' | 'pending', 'in_transit', 'delivered', 'cancelled' |
| priority | ENUM | DEFAULT 'normal' | 'low', 'normal', 'high', 'urgent' |
| scheduled_date | DATE | NOT NULL | Scheduled delivery date |
| actual_delivery_date | TIMESTAMP | | Actual delivery timestamp |
| notes | TEXT | | Delivery notes/instructions |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update timestamp |
| created_by | UUID | FK(users.id) | Creator reference |

**Indexes:**
- `idx_deliveries_number` on (delivery_number)
- `idx_deliveries_status` on (status)
- `idx_deliveries_assigned` on (assigned_to)
- `idx_deliveries_warehouse` on (warehouse_id)
- `idx_deliveries_date` on (scheduled_date)

---

### 7. delivery_items
Line items for each delivery (many-to-many between deliveries and items).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique line item identifier |
| delivery_id | UUID | FK(deliveries.id), NOT NULL | Delivery reference |
| item_id | UUID | FK(items.id), NOT NULL | Item reference |
| quantity | INTEGER | NOT NULL | Quantity to deliver |
| unit | VARCHAR(50) | NOT NULL | Unit of measurement |
| notes | TEXT | | Item-specific notes |

**Indexes:**
- `idx_delivery_items_delivery` on (delivery_id)
- `idx_delivery_items_item` on (item_id)

---

### 8. restock_requests
Tracks requests for restocking items.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique request identifier |
| request_number | VARCHAR(50) | UNIQUE, NOT NULL | Request tracking number |
| item_id | UUID | FK(items.id), NOT NULL | Item to restock |
| warehouse_id | UUID | FK(warehouses.id), NOT NULL | Warehouse location |
| requested_quantity | INTEGER | NOT NULL | Quantity requested |
| current_quantity | INTEGER | NOT NULL | Current stock level |
| reason | TEXT | | Reason for request |
| status | ENUM | DEFAULT 'pending' | 'pending', 'approved', 'rejected', 'completed' |
| priority | ENUM | DEFAULT 'normal' | 'low', 'normal', 'high', 'urgent' |
| requested_by | UUID | FK(users.id), NOT NULL | Requester reference |
| approved_by | UUID | FK(users.id) | Approver reference |
| approved_at | TIMESTAMP | | Approval timestamp |
| completed_at | TIMESTAMP | | Completion timestamp |
| created_at | TIMESTAMP | DEFAULT NOW() | Creation timestamp |

**Indexes:**
- `idx_restock_number` on (request_number)
- `idx_restock_status` on (status)
- `idx_restock_item` on (item_id)
- `idx_restock_warehouse` on (warehouse_id)
- `idx_restock_requester` on (requested_by)

---

### 9. activities
Audit log for all system activities.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique activity identifier |
| user_id | UUID | FK(users.id) | User who performed action |
| action_type | VARCHAR(100) | NOT NULL | Type of action (create, update, delete, etc.) |
| entity_type | VARCHAR(100) | NOT NULL | Entity affected (item, delivery, user, etc.) |
| entity_id | UUID | | ID of affected entity |
| description | TEXT | NOT NULL | Human-readable description |
| metadata | JSONB | | Additional action metadata |
| ip_address | VARCHAR(45) | | User's IP address |
| created_at | TIMESTAMP | DEFAULT NOW() | Activity timestamp |

**Indexes:**
- `idx_activities_user` on (user_id)
- `idx_activities_type` on (action_type)
- `idx_activities_entity` on (entity_type, entity_id)
- `idx_activities_created` on (created_at)

---

### 10. stock_movements
Tracks all stock movements (in/out) for inventory accuracy.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique movement identifier |
| item_id | UUID | FK(items.id), NOT NULL | Item reference |
| warehouse_id | UUID | FK(warehouses.id), NOT NULL | Warehouse reference |
| movement_type | ENUM | NOT NULL | 'in', 'out', 'transfer', 'adjustment' |
| quantity | INTEGER | NOT NULL | Quantity moved (positive or negative) |
| previous_quantity | INTEGER | NOT NULL | Stock before movement |
| new_quantity | INTEGER | NOT NULL | Stock after movement |
| reference_type | VARCHAR(50) | | Reference type (delivery, restock, etc.) |
| reference_id | UUID | | Reference ID |
| reason | TEXT | | Movement reason |
| performed_by | UUID | FK(users.id), NOT NULL | User who performed movement |
| created_at | TIMESTAMP | DEFAULT NOW() | Movement timestamp |

**Indexes:**
- `idx_stock_movements_item` on (item_id)
- `idx_stock_movements_warehouse` on (warehouse_id)
- `idx_stock_movements_type` on (movement_type)
- `idx_stock_movements_created` on (created_at)

---

## Relationships Summary

1. **Users ↔ Warehouses**: Many-to-Many (via user_warehouse_assignments)
2. **Warehouses → Items**: One-to-Many
3. **Categories → Items**: One-to-Many
4. **Users → Activities**: One-to-Many
5. **Deliveries ↔ Items**: Many-to-Many (via delivery_items)
6. **Users → Deliveries**: One-to-Many (assigned_to)
7. **Warehouses → Deliveries**: One-to-Many
8. **Items → Restock_Requests**: One-to-Many
9. **Users → Restock_Requests**: One-to-Many (requested_by, approved_by)
10. **Items → Stock_Movements**: One-to-Many

## Key Features

### Data Integrity
- Foreign key constraints ensure referential integrity
- Unique constraints prevent duplicate codes/SKUs
- NOT NULL constraints ensure required data

### Performance
- Strategic indexes on frequently queried columns
- Composite indexes for common query patterns
- JSONB for flexible metadata storage

### Audit Trail
- Activities table tracks all system actions
- Stock_movements table tracks inventory changes
- Timestamp fields on all tables

### Scalability
- UUID primary keys for distributed systems
- Partitioning-ready design (by warehouse_id, created_at)
- JSONB for extensible metadata

## Notes

- All timestamps are stored in UTC
- UUIDs provide globally unique identifiers
- ENUM types can be replaced with lookup tables if more flexibility is needed
- Consider adding soft delete (deleted_at) columns for data retention
- Implement row-level security (RLS) for multi-tenant isolation
