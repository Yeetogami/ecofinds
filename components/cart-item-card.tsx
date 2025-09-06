"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { useState } from "react"

interface CartItemCardProps {
  item: any
}

export function CartItemCard({ item }: CartItemCardProps) {
  const [isRemoving, setIsRemoving] = useState(false)
  const product = item.products
  const primaryImage = product?.product_images?.find((img: any) => img.sort_order === 0)?.image_url

  const handleRemove = async () => {
    setIsRemoving(true)
    try {
      const response = await fetch(`/api/cart/${product.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        window.dispatchEvent(new CustomEvent("cartUpdated"))
        window.location.reload()
      } else {
        alert("Error removing item from cart")
      }
    } catch (error) {
      alert("Error removing item from cart")
    } finally {
      setIsRemoving(false)
    }
  }

  if (!product) {
    return null
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Link href={`/products/${product.id}`}>
            <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
              {primaryImage ? (
                <img
                  src={primaryImage || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-500 text-xs">No Image</span>
              )}
            </div>
          </Link>

          <div className="flex-1 min-w-0">
            <Link href={`/products/${product.id}`}>
              <h3 className="font-semibold text-white hover:text-green-400 transition-colors line-clamp-2">
                {product.title}
              </h3>
            </Link>
            <p className="text-green-400 font-bold mt-1">₹{product.price}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-gray-400 text-sm">Quantity: {item.quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRemove}
                disabled={isRemoving}
                className="border-red-700 text-red-400 hover:bg-red-900/20 bg-transparent"
              >
                {isRemoving ? "..." : "Remove"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
