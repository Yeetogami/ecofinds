import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LogoutButton } from "@/components/logout-button"
import Link from "next/link"

export default async function MyPurchasesPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user's purchases
  const { data: purchases } = await supabase
    .from("purchases")
    .select(`
      *,
      products (
        id,
        title,
        description,
        category,
        product_images (image_url, sort_order)
      )
    `)
    .eq("buyer_id", user.id)
    .order("purchase_date", { ascending: false })

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">🛒</div>
              <span className="text-xl font-bold text-white">EcoFinds</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
                Dashboard
              </Button>
            </Link>
            <LogoutButton />
            <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">My Purchases</h1>
          <p className="text-gray-400 mt-2">View your purchase history</p>
        </div>

        {/* Purchases List */}
        {purchases && purchases.length > 0 ? (
          <div className="space-y-4">
            {purchases.map((purchase: any) => (
              <Card key={purchase.id} className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                      {purchase.products?.product_images?.[0]?.image_url ? (
                        <img
                          src={purchase.products.product_images[0].image_url || "/placeholder.svg"}
                          alt={purchase.products.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-500 text-xs">No Image</span>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{purchase.products?.title}</h3>
                      <p className="text-gray-400 text-sm mb-2 line-clamp-2">{purchase.products?.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-green-400 font-bold">₹{purchase.purchase_price}</p>
                          <p className="text-gray-500 text-xs">
                            Purchased on {new Date(purchase.purchase_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-gray-500 px-2 py-1 bg-gray-800 rounded">
                            {purchase.products?.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">📦</div>
              <h3 className="text-xl font-semibold text-white mb-2">No purchases yet</h3>
              <p className="text-gray-400 mb-6">Start shopping to see your purchase history here</p>
              <Link href="/">
                <Button className="bg-green-600 hover:bg-green-700 text-white">Start Shopping</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
