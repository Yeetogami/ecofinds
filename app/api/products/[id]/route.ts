import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  const supabase = await createClient()

  const { data: product, error } = await supabase
    .from("products")
    .select(`
      *,
      profiles:seller_id (display_name),
      product_images (image_url, sort_order)
    `)
    .eq("id", id)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 })
  }

  return NextResponse.json({ product })
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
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
      image_url,
      quantity,
      condition,
      year_of_manufacture,
      brand,
      model,
      dimensions_length,
      dimensions_width,
      dimensions_height,
      weight,
      material,
      color,
      original_packaging,
      manual_included,
      working_condition_description,
    } = body

    const updateData: any = {
      title,
      description,
      price: Number.parseFloat(price),
      category,
      updated_at: new Date().toISOString(),
    }

    if (quantity !== undefined) updateData.quantity = Number.parseInt(quantity)
    if (condition) updateData.condition = condition
    if (year_of_manufacture) updateData.year_of_manufacture = Number.parseInt(year_of_manufacture)
    if (brand) updateData.brand = brand
    if (model) updateData.model = model
    if (dimensions_length) updateData.dimensions_length = Number.parseFloat(dimensions_length)
    if (dimensions_width) updateData.dimensions_width = Number.parseFloat(dimensions_width)
    if (dimensions_height) updateData.dimensions_height = Number.parseFloat(dimensions_height)
    if (weight) updateData.weight = Number.parseFloat(weight)
    if (material) updateData.material = material
    if (color) updateData.color = color
    if (original_packaging !== undefined) updateData.original_packaging = original_packaging
    if (manual_included !== undefined) updateData.manual_included = manual_included
    if (working_condition_description) updateData.working_condition_description = working_condition_description

    const { data: product, error } = await supabase
      .from("products")
      .update(updateData)
      .eq("id", id)
      .eq("seller_id", user.id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    if (image_url) {
      await supabase.from("product_images").upsert({
        product_id: id,
        image_url,
        sort_order: 0,
      })
    }

    return NextResponse.json({ product })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { error } = await supabase.from("products").delete().eq("id", id).eq("seller_id", user.id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ message: "Product deleted successfully" })
}
