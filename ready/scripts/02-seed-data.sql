-- Inventory Management System - Seed Data
-- Version: 1.0
-- Description: Populates database with sample data for testing

-- Insert Sample Users
INSERT INTO users (id, email, password_hash, first_name, last_name, role, phone, status) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'admin@ims.mil', '$2a$10$example_hash_1', 'John', 'Commander', 'super_admin', '+1-555-0101', 'active'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'log.officer@ims.mil', '$2a$10$example_hash_2', 'Sarah', 'Mitchell', 'inventory_manager', '+1-555-0102', 'active'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'delivery@ims.mil', '$2a$10$example_hash_3', 'Mike', 'Rodriguez', 'delivery_officer', '+1-555-0103', 'active'),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'log2.officer@ims.mil', '$2a$10$example_hash_4', 'Emily', 'Chen', 'inventory_manager', '+1-555-0104', 'active');

-- Insert Sample Warehouses
INSERT INTO warehouses (id, code, name, location, capacity, current_utilization, status, manager_id) VALUES
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'WH-001', 'Main Supply Depot', 'Building A, North Wing', 10000, 7234, 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'WH-002', 'Vehicle Parts Storage', 'Building B, East Section', 5000, 3456, 'active', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44'),
('06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'WH-003', 'Food & Supplies', 'Building C, Cold Storage', 8000, 5123, 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('17eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'WH-004', 'Equipment Storage', 'Building D, Secure Area', 3000, 890, 'maintenance', NULL);

-- Insert User-Warehouse Assignments
INSERT INTO user_warehouse_assignments (user_id, warehouse_id, assigned_by) VALUES
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11');

-- Insert Sample Categories
INSERT INTO categories (id, code, name, description, created_by) VALUES
('28eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'FOOD', 'Food Supplies', 'Perishable and non-perishable food items', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('39eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'FUEL', 'Fuel & Energy', 'Diesel, gasoline, and other fuel types', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('4aeebc99-9c0b-4ef8-bb6d-6bb9bd380abb', 'PARTS', 'Vehicle Parts', 'Spare parts for vehicles and machinery', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('5beebc99-9c0b-4ef8-bb6d-6bb9bd380acc', 'TOOLS', 'Tools & Equipment', 'Hand tools, power tools, and equipment', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('6ceebc99-9c0b-4ef8-bb6d-6bb9bd380add', 'MACH', 'Machinery', 'Heavy machinery and industrial equipment', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11');

-- Insert Sample Items
INSERT INTO items (id, sku, name, description, category_id, warehouse_id, quantity, unit, min_stock_level, cost_per_unit, supplier, status, created_by) VALUES
-- Food Items
('7deebc99-9c0b-4ef8-bb6d-6bb9bd380aee', 'FOOD-001', 'Rice (White)', 'Long grain white rice', '28eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 2500, 'kg', 500, 1.50, 'Global Foods Inc', 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('8eeebc99-9c0b-4ef8-bb6d-6bb9bd380aff', 'FOOD-002', 'Canned Beans', 'Mixed beans in tomato sauce', '28eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 150, 'cans', 200, 2.25, 'Global Foods Inc', 'low_stock', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
-- Fuel Items
('9feebc99-9c0b-4ef8-bb6d-6bb9bd380b00', 'FUEL-001', 'Diesel Fuel', 'Standard diesel fuel', '39eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 15000, 'liters', 5000, 1.20, 'National Petroleum', 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('a0febc99-9c0b-4ef8-bb6d-6bb9bd380b11', 'FUEL-002', 'Gasoline (Premium)', 'High-octane gasoline', '39eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 8000, 'liters', 3000, 1.45, 'National Petroleum', 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
-- Vehicle Parts
('b1febc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'PART-001', 'Oil Filter', 'Heavy duty oil filter', '4aeebc99-9c0b-4ef8-bb6d-6bb9bd380abb', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 45, 'pieces', 50, 15.00, 'AutoParts Direct', 'low_stock', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44'),
('c2febc99-9c0b-4ef8-bb6d-6bb9bd380b33', 'PART-002', 'Brake Pads', 'Ceramic brake pads', '4aeebc99-9c0b-4ef8-bb6d-6bb9bd380abb', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 120, 'sets', 30, 45.00, 'AutoParts Direct', 'active', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44'),
-- Tools
('d3febc99-9c0b-4ef8-bb6d-6bb9bd380b44', 'TOOL-001', 'Wrench Set', 'Professional wrench set', '5beebc99-9c0b-4ef8-bb6d-6bb9bd380acc', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 25, 'sets', 10, 89.99, 'ToolMaster Pro', 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('e4febc99-9c0b-4ef8-bb6d-6bb9bd380b55', 'TOOL-002', 'Power Drill', 'Cordless power drill', '5beebc99-9c0b-4ef8-bb6d-6bb9bd380acc', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 15, 'pieces', 5, 125.00, 'ToolMaster Pro', 'active', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22');

-- Insert Sample Deliveries
INSERT INTO deliveries (id, delivery_number, warehouse_id, destination, assigned_to, status, priority, scheduled_date, notes, created_by) VALUES
('f5febc99-9c0b-4ef8-bb6d-6bb9bd380b66', 'DEL-2025-001', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'Training Facility Alpha', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'in_transit', 'high', '2025-01-20', 'Urgent delivery for training exercise', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('06ffbc99-9c0b-4ef8-bb6d-6bb9bd380b77', 'DEL-2025-002', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'Motor Pool Station', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'pending', 'normal', '2025-01-22', 'Regular maintenance supplies', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44');

-- Insert Delivery Items
INSERT INTO delivery_items (delivery_id, item_id, quantity, unit, notes) VALUES
('f5febc99-9c0b-4ef8-bb6d-6bb9bd380b66', '7deebc99-9c0b-4ef8-bb6d-6bb9bd380aee', 500, 'kg', 'Handle with care'),
('f5febc99-9c0b-4ef8-bb6d-6bb9bd380b66', 'd3febc99-9c0b-4ef8-bb6d-6bb9bd380b44', 5, 'sets', NULL),
('06ffbc99-9c0b-4ef8-bb6d-6bb9bd380b77', 'b1febc99-9c0b-4ef8-bb6d-6bb9bd380b22', 20, 'pieces', 'Priority item');

-- Insert Sample Restock Requests
INSERT INTO restock_requests (id, request_number, item_id, warehouse_id, requested_quantity, current_quantity, reason, status, priority, requested_by) VALUES
('17f0bc99-9c0b-4ef8-bb6d-6bb9bd380b88', 'RST-2025-001', '8eeebc99-9c0b-4ef8-bb6d-6bb9bd380aff', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 300, 150, 'Below minimum stock level', 'pending', 'high', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('28f1bc99-9c0b-4ef8-bb6d-6bb9bd380b99', 'RST-2025-002', 'b1febc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 100, 45, 'Approaching minimum threshold', 'approved', 'normal', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44');

-- Insert Sample Activities
INSERT INTO activities (user_id, action_type, entity_type, entity_id, description) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'create', 'warehouse', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'Created warehouse: Main Supply Depot'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'create', 'item', '7deebc99-9c0b-4ef8-bb6d-6bb9bd380aee', 'Added new item: Rice (White)'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'create', 'restock_request', '17f0bc99-9c0b-4ef8-bb6d-6bb9bd380b88', 'Requested restock for Canned Beans'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'update', 'delivery', 'f5febc99-9c0b-4ef8-bb6d-6bb9bd380b66', 'Updated delivery status to In Transit');

-- Insert Sample Stock Movements
INSERT INTO stock_movements (item_id, warehouse_id, movement_type, quantity, previous_quantity, new_quantity, reference_type, reason, performed_by) VALUES
('7deebc99-9c0b-4ef8-bb6d-6bb9bd380aee', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'in', 1000, 1500, 2500, 'restock', 'Regular restock from supplier', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('8eeebc99-9c0b-4ef8-bb6d-6bb9bd380aff', '06eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'out', -50, 200, 150, 'delivery', 'Delivered to Training Facility', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('b1febc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'out', -5, 50, 45, 'delivery', 'Sent to Motor Pool', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44');

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Sample data inserted successfully!';
    RAISE NOTICE 'Users: 4 | Warehouses: 4 | Categories: 5 | Items: 8';
    RAISE NOTICE 'Default login credentials (for testing):';
    RAISE NOTICE '  Super Admin: admin@ims.mil';
    RAISE NOTICE '  Inventory Manager: log.officer@ims.mil';
    RAISE NOTICE '  Delivery Officer: delivery@ims.mil';
END $$;
