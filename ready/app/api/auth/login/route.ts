import { type NextRequest, NextResponse } from "next/server"
import type { LoginRequest, LoginResponse } from "@/lib/api-types"

// Mock user database (replace with actual database in production)
const mockUsers = [
  {
    id: "user-1",
    email: "admin@ims.com",
    password: "admin123", // In production, use hashed passwords
    firstName: "John",
    lastName: "Admin",
    role: "super-admin" as const,
    phone: "+1234567890",
    status: "active" as const,
    assignedWarehouses: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "user-2",
    email: "manager@ims.com",
    password: "manager123",
    firstName: "Sarah",
    lastName: "Manager",
    role: "inventory-manager" as const,
    phone: "+1234567891",
    status: "active" as const,
    assignedWarehouses: ["WH-001"],
    createdAt: new Date().toISOString(),
  },
  {
    id: "user-3",
    email: "delivery@ims.com",
    password: "delivery123",
    firstName: "Mike",
    lastName: "Delivery",
    role: "delivery-officer" as const,
    phone: "+1234567892",
    status: "active" as const,
    assignedWarehouses: [],
    createdAt: new Date().toISOString(),
  },
]

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json()
    const { email, password } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Email and password are required",
          },
        },
        { status: 400 },
      )
    }

    // Find user
    const user = mockUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "UNAUTHORIZED",
            message: "Invalid email or password",
          },
        },
        { status: 401 },
      )
    }

    // Check if user is active
    if (user.status !== "active") {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "FORBIDDEN",
            message: "Account is inactive",
          },
        },
        { status: 403 },
      )
    }

    // Generate token (in production, use proper JWT)
    const token = Buffer.from(
      JSON.stringify({
        userId: user.id,
        email: user.email,
        role: user.role,
        assignedWarehouses: user.assignedWarehouses,
      }),
    ).toString("base64")

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    const response: LoginResponse = {
      success: true,
      data: {
        user: userWithoutPassword,
        token,
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: "An error occurred during login",
        },
      },
      { status: 500 },
    )
  }
}
