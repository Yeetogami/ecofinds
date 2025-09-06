-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- Products policies
CREATE POLICY "products_select_all" ON public.products FOR SELECT USING (status = 'available');
CREATE POLICY "products_insert_own" ON public.products FOR INSERT WITH CHECK (auth.uid() = seller_id);
CREATE POLICY "products_update_own" ON public.products FOR UPDATE USING (auth.uid() = seller_id);
CREATE POLICY "products_delete_own" ON public.products FOR DELETE USING (auth.uid() = seller_id);

-- Product images policies (inherit from products)
CREATE POLICY "product_images_select_all" ON public.product_images FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.products WHERE products.id = product_images.product_id AND products.status = 'available')
);
CREATE POLICY "product_images_insert_own" ON public.product_images FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.products WHERE products.id = product_images.product_id AND auth.uid() = products.seller_id)
);
CREATE POLICY "product_images_update_own" ON public.product_images FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.products WHERE products.id = product_images.product_id AND auth.uid() = products.seller_id)
);
CREATE POLICY "product_images_delete_own" ON public.product_images FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.products WHERE products.id = product_images.product_id AND auth.uid() = products.seller_id)
);

-- Cart items policies
CREATE POLICY "cart_items_select_own" ON public.cart_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "cart_items_insert_own" ON public.cart_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "cart_items_update_own" ON public.cart_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "cart_items_delete_own" ON public.cart_items FOR DELETE USING (auth.uid() = user_id);

-- Purchases policies
CREATE POLICY "purchases_select_own" ON public.purchases FOR SELECT USING (auth.uid() = buyer_id);
CREATE POLICY "purchases_insert_own" ON public.purchases FOR INSERT WITH CHECK (auth.uid() = buyer_id);
