import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AddToCartButton } from "@/components/add-to-cart-button"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Fetch product details
  const { data: product, error } = await supabase
    .from("products")
    .select(`
      *,
      profiles:seller_id (display_name),
      product_images (image_url, sort_order)
    `)
    .eq("id", id)
    .single()

  if (error || !product) {
    notFound()
  }

  const images = product.product_images?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []
  const primaryImage = images[0]?.image_url

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      {/* Product Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden">
              {primaryImage ? (
                <img
                  src={primaryImage || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gray-500 text-lg">Product Image</span>
                </div>
              )}
            </div>

            {/* Image Carousel Dots */}
            {images.length > 1 && (
              <div className="flex justify-center gap-2">
                {images.map((_: any, index: number) => (
                  <div key={index} className={`w-2 h-2 rounded-full ${index === 0 ? "bg-green-500" : "bg-gray-600"}`} />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{product.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="bg-green-600 text-white">
                  {product.category}
                </Badge>
                <Badge variant="outline" className="border-gray-600 text-gray-300">
                  {product.status}
                </Badge>
              </div>
              <p className="text-2xl font-bold text-green-400 mb-4">₹{product.price}</p>
            </div>

            {/* Product Description */}
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Product Description</h3>
                <p className="text-gray-300 leading-relaxed">{product.description}</p>

                <div className="mt-4 space-y-2">
                  {product.condition && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Condition:</span> {product.condition}
                    </p>
                  )}
                  {product.brand && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Brand:</span> {product.brand}
                    </p>
                  )}
                  {product.model && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Model:</span> {product.model}
                    </p>
                  )}
                  {product.material && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Material:</span> {product.material}
                    </p>
                  )}
                  {product.color && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Color:</span> {product.color}
                    </p>
                  )}
                  {product.working_condition_description && (
                    <p className="text-gray-400">
                      <span className="text-gray-300">Working Condition:</span> {product.working_condition_description}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Seller Information</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {product.profiles?.display_name?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{product.profiles?.display_name || "Anonymous Seller"}</p>
                    <p className="text-gray-400 text-sm">Verified Seller</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add to Cart Button */}
            <div className="space-y-3">
              {user ? (
                <AddToCartButton productId={product.id} />
              ) : (
                <div className="space-y-2">
                  <Link href="/auth/login" className="block">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                      Login to Add to Cart
                    </Button>
                  </Link>
                  <p className="text-gray-400 text-sm text-center">
                    You need to be logged in to add items to your cart
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
