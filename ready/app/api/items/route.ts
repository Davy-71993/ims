import { type NextRequest, NextResponse } from "next/server"
import type { Item, CreateItemRequest, ItemsListResponse } from "@/lib/api-types"

// Mock items data (replace with actual database in production)
const mockItems: Item[] = [
  {
    id: "item-1",
    sku: "FOOD-001",
    name: "Rice (50kg bags)",
    description: "Premium quality rice",
    category: { id: "cat-1", name: "Food Supplies", code: "FOOD" },
    warehouse: { id: "WH-001", name: "Main Storage Facility", code: "WH-001" },
    quantity: 150,
    unit: "bags",
    minStockLevel: 50,
    maxStockLevel: 200,
    costPerUnit: 45.0,
    totalValue: 6750.0,
    status: "in-stock",
    location: "A-12",
    supplier: "ABC Suppliers",
    lastRestocked: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const warehouseId = searchParams.get("warehouseId")
    const categoryId = searchParams.get("categoryId")
    const status = searchParams.get("status")
    const search = searchParams.get("search")
    const lowStock = searchParams.get("lowStock")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    let filteredItems = [...mockItems]

    // Apply filters
    if (warehouseId) {
      filteredItems = filteredItems.filter((item) => item.warehouse.id === warehouseId)
    }

    if (categoryId) {
      filteredItems = filteredItems.filter((item) => item.category.id === categoryId)
    }

    if (status) {
      filteredItems = filteredItems.filter((item) => item.status === status)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filteredItems = filteredItems.filter(
        (item) => item.name.toLowerCase().includes(searchLower) || item.sku.toLowerCase().includes(searchLower),
      )
    }

    if (lowStock === "true") {
      filteredItems = filteredItems.filter((item) => item.quantity < item.minStockLevel)
    }

    // Pagination
    const total = filteredItems.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedItems = filteredItems.slice(startIndex, endIndex)

    const response: ItemsListResponse = {
      success: true,
      data: {
        items: paginatedItems,
        pagination: {
          total,
          page,
          limit,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("[v0] Get items error:", error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "Failed to fetch items",
        },
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateItemRequest = await request.json()

    // Validate required fields
    if (
      !body.sku ||
      !body.name ||
      !body.categoryId ||
      !body.warehouseId ||
      body.quantity === undefined ||
      !body.unit ||
      body.minStockLevel === undefined ||
      body.costPerUnit === undefined
    ) {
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

    // Check for duplicate SKU
    if (mockItems.some((item) => item.sku === body.sku)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "CONFLICT",
            message: "SKU already exists",
          },
        },
        { status: 409 },
      )
    }

    // Determine status based on quantity
    let status: "in-stock" | "low-stock" | "out-of-stock" = "in-stock"
    if (body.quantity === 0) {
      status = "out-of-stock"
    } else if (body.quantity < body.minStockLevel) {
      status = "low-stock"
    }

    // Create new item
    const newItem: Item = {
      id: `item-${Date.now()}`,
      sku: body.sku,
      name: body.name,
      description: body.description,
      category: { id: body.categoryId, name: "Category Name", code: "CAT" }, // Mock
      warehouse: { id: body.warehouseId, name: "Warehouse Name", code: "WH" }, // Mock
      quantity: body.quantity,
      unit: body.unit,
      minStockLevel: body.minStockLevel,
      maxStockLevel: body.maxStockLevel,
      costPerUnit: body.costPerUnit,
      totalValue: body.quantity * body.costPerUnit,
      status,
      location: body.location,
      supplier: body.supplier,
      expiryDate: body.expiryDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    mockItems.push(newItem)

    return NextResponse.json(
      {
        success: true,
        data: newItem,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create item error:", error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "Failed to create item",
        },
      },
      { status: 500 },
    )
  }
}
