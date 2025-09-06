-- Add missing product fields to match the comprehensive form
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS year_of_manufacture INTEGER,
ADD COLUMN IF NOT EXISTS brand VARCHAR(100),
ADD COLUMN IF NOT EXISTS model VARCHAR(100),
ADD COLUMN IF NOT EXISTS dimensions_length DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS dimensions_width DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS dimensions_height DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS weight DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS material VARCHAR(100),
ADD COLUMN IF NOT EXISTS color VARCHAR(50),
ADD COLUMN IF NOT EXISTS original_packaging BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS manual_included BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS working_condition_description TEXT;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_material ON products(material);
CREATE INDEX IF NOT EXISTS idx_products_condition ON products(condition);
CREATE INDEX IF NOT EXISTS idx_products_year ON products(year_of_manufacture);

-- Update RLS policies to include new fields
DROP POLICY IF EXISTS "Users can view all available products" ON products;
CREATE POLICY "Users can view all available products" ON products
  FOR SELECT USING (status = 'available');

DROP POLICY IF EXISTS "Users can manage their own products" ON products;
CREATE POLICY "Users can manage their own products" ON products
  FOR ALL USING (auth.uid() = seller_id);
