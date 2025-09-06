import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)
  const search = searchParams.get("search")
  const category = searchParams.get("category")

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

  const { data: products, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ products })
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
    const {
      title,
      description,
      price,
      category,
      imageUrl,
      quantity,
      condition,
      yearOfManufacture,
      brand,
      model,
      dimensionsLength,
      dimensionsWidth,
      dimensionsHeight,
      weight,
      material,
      color,
      originalPackaging,
      manualIncluded,
      workingConditionDescription,
    } = body

    // Validate required fields
    if (!title || !description || !price || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create product with all fields
    const { data: product, error: productError } = await supabase
      .from("products")
      .insert({
        seller_id: user.id,
        title,
        description,
        price: Number.parseFloat(price),
        category,
        quantity: quantity ? Number.parseInt(quantity) : 1,
        condition,
        year_of_manufacture: yearOfManufacture ? Number.parseInt(yearOfManufacture) : null,
        brand,
        model,
        dimensions_length: dimensionsLength ? Number.parseFloat(dimensionsLength) : null,
        dimensions_width: dimensionsWidth ? Number.parseFloat(dimensionsWidth) : null,
        dimensions_height: dimensionsHeight ? Number.parseFloat(dimensionsHeight) : null,
        weight: weight ? Number.parseFloat(weight) : null,
        material,
        color,
        original_packaging: originalPackaging || false,
        manual_included: manualIncluded || false,
        working_condition_description: workingConditionDescription,
        status: "available",
      })
      .select()
      .single()

    if (productError) {
      return NextResponse.json({ error: productError.message }, { status: 400 })
    }

    // Add image if provided
    if (imageUrl && product) {
      const { error: imageError } = await supabase.from("product_images").insert({
        product_id: product.id,
        image_url: imageUrl,
        sort_order: 0,
      })

      if (imageError) {
        console.error("Error adding product image:", imageError)
      }
    }

    return NextResponse.json({ product })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}
