-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  sizes TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  category TEXT NOT NULL DEFAULT 'Eau de Parfum',
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create reviews table
CREATE TABLE public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Create public read policies (anyone can view products and reviews)
CREATE POLICY "Anyone can view products" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view reviews" 
ON public.reviews 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can add reviews" 
ON public.reviews 
FOR INSERT 
WITH CHECK (true);

-- Insert sample perfume products
INSERT INTO public.products (name, description, short_description, price, sizes, images, category, featured) VALUES
(
  'Midnight Rose',
  'A captivating blend of Bulgarian rose, midnight jasmine, and warm amber that evokes the enchanting beauty of a moonlit garden. This sophisticated fragrance opens with sparkling bergamot and pink pepper, leading to a heart of velvety rose petals and exotic jasmine. The base notes of golden amber, sandalwood, and white musk create a sensual and lasting impression. Perfect for evening occasions and romantic moments.',
  'A captivating blend of Bulgarian rose and midnight jasmine',
  185.00,
  ARRAY['30ml', '50ml', '100ml'],
  ARRAY['https://images.unsplash.com/photo-1541643600914-78b084683601?w=800', 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800', 'https://images.unsplash.com/photo-1592914610354-fd354ea45e48?w=800'],
  'Eau de Parfum',
  true
),
(
  'Ocean Breeze',
  'Experience the freshness of the Mediterranean coast with this invigorating marine fragrance. Ocean Breeze captures the essence of sea spray, coastal herbs, and sun-warmed driftwood. Top notes of citrus zest and marine accord blend seamlessly with a heart of lavender and rosemary. The dry down reveals notes of cedarwood, musk, and a hint of sea salt. Ideal for daytime wear and casual elegance.',
  'Fresh marine notes with Mediterranean herbs',
  145.00,
  ARRAY['50ml', '100ml'],
  ARRAY['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800', 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800', 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800'],
  'Eau de Toilette',
  true
),
(
  'Velvet Oud',
  'An opulent oriental masterpiece featuring the precious essence of aged agarwood. Velvet Oud opens with saffron and Turkish rose, unfolding into a rich heart of pure oud and frankincense. The base is a symphony of benzoin, vanilla absolute, and rare musks. This luxurious fragrance is crafted for those who appreciate the art of fine perfumery and desire to make a bold statement.',
  'Opulent oriental masterpiece with aged agarwood',
  320.00,
  ARRAY['30ml', '50ml', '100ml'],
  ARRAY['https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800', 'https://images.unsplash.com/photo-1619994121345-b61cd610c5a6?w=800', 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=800'],
  'Parfum',
  true
),
(
  'Golden Amber',
  'A warm and inviting fragrance that wraps you in pure comfort. Golden Amber features rich notes of honey, warm spices, and precious amber resin. The composition opens with cardamom and orange blossom, developing into a heart of labdanum and benzoin. Base notes of vanilla, tonka bean, and white musk provide lasting warmth. Perfect for autumn and winter evenings.',
  'Warm honey and precious amber resin',
  165.00,
  ARRAY['30ml', '50ml', '100ml'],
  ARRAY['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800', 'https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=800', 'https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?w=800'],
  'Eau de Parfum',
  false
),
(
  'White Gardenia',
  'A luminous floral fragrance celebrating the intoxicating beauty of white flowers. White Gardenia opens with green notes and Italian lemon, leading to an abundant bouquet of gardenia, tuberose, and ylang-ylang. The creamy base of coconut, sandalwood, and soft musks creates an elegant and feminine trail. A timeless classic for the modern woman.',
  'Luminous floral with intoxicating white flowers',
  175.00,
  ARRAY['30ml', '50ml', '100ml'],
  ARRAY['https://images.unsplash.com/photo-1605651531144-51381895e23d?w=800', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=800', 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800'],
  'Eau de Parfum',
  true
);

-- Insert sample reviews
INSERT INTO public.reviews (product_id, author_name, rating, comment) 
SELECT 
  p.id,
  'Sophie M.',
  5,
  'Absolutely stunning fragrance! The rose notes are so natural and elegant. I receive compliments every time I wear it.'
FROM public.products p WHERE p.name = 'Midnight Rose';

INSERT INTO public.reviews (product_id, author_name, rating, comment) 
SELECT 
  p.id,
  'James L.',
  4,
  'Beautiful scent that lasts all day. Perfect for special occasions.'
FROM public.products p WHERE p.name = 'Midnight Rose';

INSERT INTO public.reviews (product_id, author_name, rating, comment) 
SELECT 
  p.id,
  'Michael R.',
  5,
  'My new signature scent! Fresh and sophisticated without being overpowering.'
FROM public.products p WHERE p.name = 'Ocean Breeze';

INSERT INTO public.reviews (product_id, author_name, rating, comment) 
SELECT 
  p.id,
  'David K.',
  5,
  'The oud in this is exceptional quality. Complex and long-lasting.'
FROM public.products p WHERE p.name = 'Velvet Oud';

INSERT INTO public.reviews (product_id, author_name, rating, comment) 
SELECT 
  p.id,
  'Elena V.',
  5,
  'Pure luxury in a bottle. Worth every penny.'
FROM public.products p WHERE p.name = 'Velvet Oud';