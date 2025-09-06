import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { CartItemCard } from "@/components/cart-item-card"
import Link from "next/link"

export default async function CartPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch cart items
  const { data: cartItems } = await supabase
    .from("cart_items")
    .select(`
      *,
      products (
        id,
        title,
        price,
        status,
        product_images (image_url, sort_order)
      )
    `)
    .eq("user_id", user.id)
    .order("added_at", { ascending: false })

  // Filter available items and calculate total
  const availableItems = cartItems?.filter((item: any) => item.products?.status === "available") || []
  const total = availableItems.reduce((sum: number, item: any) => sum + item.products.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      {/* Cart Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">Shopping Cart</h1>
        </div>

        {availableItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {availableItems.map((item: any) => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>

            {/* Cart Summary */}
            <div>
              <Card className="bg-gray-900 border-gray-800 sticky top-8">
                <CardHeader>
                  <CardTitle className="text-white">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-gray-300">
                    <span>Items ({availableItems.length})</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between text-white font-semibold text-lg">
                      <span>Total price to pay:</span>
                      <span>₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 py-3">
                    Checkout
                  </Button>
                  <p className="text-xs text-gray-500 text-center">
                    Checkout functionality will be implemented in future versions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">🛒</div>
              <h3 className="text-xl font-semibold text-white mb-2">Your cart is empty</h3>
              <p className="text-gray-400 mb-6">Start shopping to add items to your cart</p>
              <Link href="/">
                <Button className="bg-green-600 hover:bg-green-700 text-white">Continue Shopping</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
