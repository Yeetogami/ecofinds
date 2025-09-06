import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { data: purchases, error } = await supabase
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

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ purchases })
}
