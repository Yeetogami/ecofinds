"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useState } from "react"

interface ProductCardProps {
  product: any
  showActions?: boolean
}

export function ProductCard({ product, showActions = false }: ProductCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const primaryImage = product.product_images?.find((img: any) => img.sort_order === 0)?.image_url

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return

    setIsDeleting(true)
    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        window.location.reload()
      } else {
        alert("Error deleting product")
      }
    } catch (error) {
      alert("Error deleting product")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`}>
          <div className="aspect-square bg-gray-800 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
            {primaryImage ? (
              <img
                src={primaryImage || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-500">No Image</span>
            )}
          </div>
        </Link>

        <div className="space-y-2">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-white hover:text-green-400 transition-colors line-clamp-2">
              {product.title}
            </h3>
          </Link>
          <p className="text-gray-400 text-sm line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-green-400 font-bold">₹{product.price}</span>
            <Badge variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
              {product.category}
            </Badge>
          </div>

          {!showActions && product.profiles && (
            <p className="text-xs text-gray-500">by {product.profiles.display_name}</p>
          )}

          {showActions && (
            <>
              <div className="text-xs text-gray-500">
                Status: <span className="text-green-400">{product.status}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <Link href={`/dashboard/edit-product/${product.id}`} className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent"
                  >
                    Edit
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 border-red-700 text-red-400 hover:bg-red-900/20 bg-transparent"
                >
                  {isDeleting ? "..." : "Delete"}
                </Button>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
