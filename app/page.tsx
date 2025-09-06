import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { SearchAndFilter } from "@/components/search-and-filter"
import Link from "next/link"
import { Header } from "@/components/header"

interface PageProps {
  searchParams: Promise<{
    search?: string
    category?: string
  }>
}

export default async function LandingPage({ searchParams }: PageProps) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const params = await searchParams
  const search = params.search
  const category = params.category

  // Fetch products with search and filter
  let query = supabase
    .from("products")
    .select(`
      *,
      profiles:seller_id (display_name),
      product_images (image_url, sort_order)
    `)
    .eq("status", "available")
    .order("created_at", { ascending: false })

  if (search) {
    query = query.ilike("title", `%${search}%`)
  }

  if (category && category !== "all") {
    query = query.eq("category", category)
  }

  const { data: products } = await query

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <SearchAndFilter currentSearch={search} currentCategory={category} />

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} showActions={false} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
              <p className="text-gray-400 mb-4">
                {search || category ? "Try adjusting your search or filters" : "No products available yet"}
              </p>
              {user && (
                <Link href="/dashboard/add-product">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">List Your First Product</Button>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Welcome Message for New Users */}
        {!user && (!products || products.length === 0) && (
          <div className="text-center py-12">
            <h1 className="text-4xl font-bold text-white mb-4">Welcome to EcoFinds</h1>
            <p className="text-xl text-gray-400 mb-8">Discover sustainable second-hand treasures</p>
            <div className="space-x-4">
              <Link href="/auth/signup">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">Get Started</Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="border-gray-700 text-gray-300 hover:bg-gray-800 px-8 py-3 bg-transparent"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
