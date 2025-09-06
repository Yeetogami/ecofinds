"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useCart } from "@/providers/cart-provider"

interface AddToCartButtonProps {
  productId: string
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const { refreshCart } = useCart()

  const handleAddToCart = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          quantity: 1,
        }),
      })

      if (response.ok) {
        setIsAdded(true)
        await refreshCart()
        setTimeout(() => setIsAdded(false), 2000)
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      alert("An error occurred while adding to cart")
    } finally {
      setIsLoading(false)
    }
  }

  if (isAdded) {
    return (
      <Button className="w-full bg-green-600 text-white py-3" disabled>
        ✓ Added to Cart
      </Button>
    )
  }

  return (
    <Button
      onClick={handleAddToCart}
      disabled={isLoading}
      className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 py-3"
    >
      {isLoading ? "Adding..." : "Add to Cart"}
    </Button>
  )
}
