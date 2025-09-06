import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { data: cartItems, error } = await supabase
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

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  // Filter out products that are no longer available
  const availableCartItems = cartItems?.filter((item: any) => item.products?.status === "available") || []

  return NextResponse.json({ cartItems: availableCartItems })
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { productId, quantity = 1 } = body

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 })
    }

    // Check if product exists and is available
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id, status, seller_id")
      .eq("id", productId)
      .single()

    if (productError || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    if (product.status !== "available") {
      return NextResponse.json({ error: "Product is not available" }, { status: 400 })
    }

    // Prevent users from adding their own products to cart
    if (product.seller_id === user.id) {
      return NextResponse.json({ error: "Cannot add your own product to cart" }, { status: 400 })
    }

    // Try to insert or update cart item
    const { data: cartItem, error } = await supabase
      .from("cart_items")
      .upsert(
        {
          user_id: user.id,
          product_id: productId,
          quantity: Number.parseInt(quantity),
        },
        {
          onConflict: "user_id,product_id",
        },
      )
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ cartItem })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}
