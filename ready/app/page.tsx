"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DEMO_USERS, type UserRole } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<UserRole>("super-admin")

  const handleLogin = () => {
    // Store selected role in sessionStorage for demo purposes
    sessionStorage.setItem("userRole", selectedRole)

    // Redirect based on role
    switch (selectedRole) {
      case "super-admin":
        router.push("/super-admin")
        break
      case "inventory-manager":
        // Redirect to first warehouse by default
        router.push("/inventory/WH-001")
        break
      case "delivery-officer":
        router.push("/delivery-officer")
        break
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary via-background to-muted p-4">
      <div className="w-full max-w-7xl">
        <div className="max-w-md mx-auto">
          <div className="bg-card rounded-lg shadow-2xl p-8 border border-border">
            {/* Logo/Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-lg mb-4">
                <svg
                  className="w-10 h-10 text-primary-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">IMS Training</h1>
              <p className="text-muted-foreground">Inventory Management System</p>
            </div>

            {/* Role Selection */}
            <div className="space-y-4 mb-6">
              <label className="block text-sm font-semibold text-foreground mb-2">Select User Role</label>

              {DEMO_USERS.map((user) => (
                <button
                  key={user.id}
                  onClick={() => setSelectedRole(user.role)}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedRole === user.role
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${selectedRole === user.role ? "bg-primary" : "bg-muted"}`} />
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">{user.name}</div>
                      <div className="text-sm text-muted-foreground capitalize">{user.role.replace("-", " ")}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Access Dashboard
            </button>

            {/* Info */}
            <p className="text-xs text-muted-foreground text-center mt-6">Training Environment - Demo Data Only</p>
          </div>
        </div>
      </div>
    </div>
  )
}
