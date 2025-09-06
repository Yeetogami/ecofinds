import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import Link from "next/link"
import { ProductCard } from "@/components/product-card"

export default async function MyListingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user's products
  const { data: products } = await supabase
    .from("products")
    .select(`
      *,
      product_images (image_url, sort_order)
    `)
    .eq("seller_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        {/* Page Title and Add Button */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">My Listings</h1>
          <Link href="/dashboard/add-product">
            <Button className="bg-green-600 hover:bg-green-700 text-white">+ Add New</Button>
          </Link>
        </div>

        {/* Filter Options */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
            Sort
          </Button>
          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
            Filter
          </Button>
          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
            Group by
          </Button>
        </div>

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} showActions={true} />
            ))}
          </div>
        ) : (
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="text-center py-12">
              <p className="text-gray-400 mb-4">You haven't listed any products yet.</p>
              <Link href="/dashboard/add-product">
                <Button className="bg-green-600 hover:bg-green-700 text-white">Add Your First Product</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 text-xs text-gray-500">
          <p>Clicking on the product should open the product page</p>
        </div>
      </div>
    </div>
  )
}
