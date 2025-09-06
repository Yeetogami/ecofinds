"use client"

import { ProductForm } from "@/components/product-form"
import { Button } from "@/components/ui/button"
import { LogoutButton } from "@/components/logout-button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const [productId, setProductId] = useState<string>("")
  const [product, setProduct] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingProduct, setIsLoadingProduct] = useState(true)
  const router = useRouter()

  useEffect(() => {
    params.then((resolvedParams) => {
      setProductId(resolvedParams.id)
    })
  }, [params])

  useEffect(() => {
    if (productId) {
      fetchProduct()
    }
  }, [productId])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${productId}`)
      if (response.ok) {
        const data = await response.json()
        setProduct(data.product)
      }
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setIsLoadingProduct(false)
    }
  }

  const handleSubmit = async (productData: any) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      })

      if (response.ok) {
        router.push("/dashboard/my-listings")
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      alert("An error occurred while updating the product")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingProduct) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white">Product not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">🛒</div>
              <span className="text-xl font-bold text-white">EcoFinds</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/my-listings">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
                My Listings
              </Button>
            </Link>
            <LogoutButton />
            <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <ProductForm
            onSubmit={handleSubmit}
            initialData={product}
            isLoading={isLoading}
            submitText="Update Product"
          />
        </div>
      </div>
    </div>
  )
}
