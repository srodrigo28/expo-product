INSERT INTO public.products (
  name,
  description,
  price,
  category_id,
  sizes,
  main_image,
  additional_images,
  featured,
  brand,
  material,
  active
) VALUES (
  'Camiseta Básica',
  'Camiseta de algodão confortável para o dia a dia',
  49.90,
  '76868737-e4ea-4a63-b278-c873786d7f38',
  ARRAY['P', 'M', 'G', 'GG'],
  'https://example.com/images/camiseta.jpg',
  ARRAY['https://example.com/images/camiseta2.jpg', 'https://example.com/images/camiseta3.jpg'],
  true,
  'Marca Exemplo',
  '100% Algodão',
  true
);