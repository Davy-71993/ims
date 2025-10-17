import { type NextRequest, NextResponse } from "next/server"
import type { Warehouse, CreateWarehouseRequest } from "@/lib/api-types"

// Mock warehouse data (replace with actual database in production)
const mockWarehouses: Warehouse[] = [
  {
    id: "WH-001",
    code: "WH-001",
    name: "Main Storage Facility",
    location: "Building A, Floor 1",
    address: "123 Military Base Road",
    capacity: 10000,
    currentOccupancy: 7500,
    status: "active",
    contactPerson: "John Smith",
    contactPhone: "+1234567890",
    description: "Primary storage for food and supplies",
    itemCount: 156,
    lowStockCount: 12,
    createdAt: new Date().toISOString(),
  },
  {
    id: "WH-002",
    code: "WH-002",
    name: "Vehicle Parts Depot",
    location: "Building B, Floor 2",
    address: "456 Military Base Road",
    capacity: 5000,
    currentOccupancy: 3200,
    status: "active",
    contactPerson: "Jane Doe",
    contactPhone: "+1234567891",
    description: "Storage for vehicle parts and machinery",
    itemCount: 89,
    lowStockCount: 5,
    createdAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const userId = searchParams.get("userId")

    let filteredWarehouses = [...mockWarehouses]

    // Filter by status
    if (status) {
      filteredWarehouses = filteredWarehouses.filter((w) => w.status === status)
    }

    // Filter by assigned user (mock implementation)
    if (userId) {
      // In production, query user-warehouse assignments from database
      filteredWarehouses = filteredWarehouses.filter((w) => w.id.includes("WH-001"))
    }

    return NextResponse.json({
      success: true,
      data: filteredWarehouses,
    })
  } catch (error) {
    console.error("[v0] Get warehouses error:", error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "Failed to fetch warehouses",
        },
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateWarehouseRequest = await request.json()

    // Validate required fields
    if (!body.code || !body.name || !body.location || !body.capacity) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Missing required fields",
          },
        },
        { status: 400 },
      )
    }

    // Check for duplicate code
    if (mockWarehouses.some((w) => w.code === body.code)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "CONFLICT",
            message: "Warehouse code already exists",
          },
        },
        { status: 409 },
      )
    }

    // Create new warehouse
    const newWarehouse: Warehouse = {
      id: body.code,
      code: body.code,
      name: body.name,
      location: body.location,
      address: body.address,
      capacity: body.capacity,
      currentOccupancy: 0,
      status: "active",
      contactPerson: body.contactPerson,
      contactPhone: body.contactPhone,
      description: body.description,
      itemCount: 0,
      lowStockCount: 0,
      createdAt: new Date().toISOString(),
    }

    mockWarehouses.push(newWarehouse)

    return NextResponse.json(
      {
        success: true,
        data: newWarehouse,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create warehouse error:", error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "Failed to create warehouse",
        },
      },
      { status: 500 },
    )
  }
}
