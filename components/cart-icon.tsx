"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/providers/cart-provider"
import Link from "next/link"

export function CartIcon() {
  const { cartCount } = useCart()

  return (
    <Link href="/cart">
      <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800 relative">
        🛒 Cart
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Button>
    </Link>
  )
}
