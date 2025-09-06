import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogoutButton } from "@/components/logout-button"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"
import { Header } from "@/components/header"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: products } = await supabase
    .from("products")
    .select(`
      *,
      profiles:seller_id (display_name),
      product_images (image_url, sort_order)
    `)
    .eq("status", "available")
    .order("created_at", { ascending: false })
    .limit(8)

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">🛒</div>
              <span className="text-xl font-bold text-white">EcoFinds</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <LogoutButton />
            <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  Welcome back, {profile?.display_name || "User"}!
                  <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 bg-transparent">
                    Edit Profile
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Manage your listings and explore new products below.</p>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Section */}
          <div>
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/my-listings">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent"
                  >
                    My Listings
                  </Button>
                </Link>
                <Link href="/dashboard/my-purchases">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent"
                  >
                    My Purchases
                  </Button>
                </Link>
                <Link href="/dashboard/add-product">
                  <Button className="w-full justify-start bg-green-600 hover:bg-green-700 text-white">
                    + Add Product
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Available Products</h2>
            <Link href="/">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
                View All
              </Button>
            </Link>
          </div>

          {products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} showActions={false} />
              ))}
            </div>
          ) : (
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="text-center py-12">
                <p className="text-gray-400 mb-4">No products available yet.</p>
                <Link href="/dashboard/add-product">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">Add the First Product</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
