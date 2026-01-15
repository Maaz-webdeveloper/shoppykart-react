export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'men' | 'women';
  description: string;
  sizes?: string[];
  colors?: string[];
}

export const products: Product[] = [
  // Men's Products
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Premium cotton t-shirt with a comfortable fit. Perfect for everyday wear.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Navy']
  },
  {
    id: '2',
    name: 'Slim Fit Denim Jeans',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Classic blue denim jeans with a modern slim fit. Durable and stylish.',
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Blue', 'Black', 'Light Blue']
  },
  {
    id: '3',
    name: 'Formal Dress Shirt',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb7080?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Crisp white dress shirt perfect for business or formal occasions.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Light Blue', 'Pink']
  },
  {
    id: '4',
    name: 'Hooded Sweatshirt',
    price: 64.99,
    originalPrice: 84.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Comfortable hooded sweatshirt made from premium cotton blend.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy']
  },
  {
    id: '5',
    name: 'Leather Jacket',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Genuine leather jacket with a classic biker style. Timeless and durable.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown']
  },
  {
    id: '6',
    name: 'Chino Pants',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop',
    category: 'men',
    description: 'Versatile chino pants perfect for both casual and smart casual looks.',
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Khaki', 'Navy', 'Olive']
  },
  // Women's Products
  {
    id: '7',
    name: 'Floral Summer Dress',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Beautiful floral print dress perfect for summer days. Light and airy fabric.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Print', 'Blue Print', 'Pink Print']
  },
  {
    id: '8',
    name: 'High-Waisted Jeans',
    price: 74.99,
    originalPrice: 94.99,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Stylish high-waisted jeans with a flattering fit. Perfect for any occasion.',
    sizes: ['24', '26', '28', '30', '32'],
    colors: ['Blue', 'Black', 'Light Blue']
  },
  {
    id: '9',
    name: 'Silk Blouse',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Elegant silk blouse with a sophisticated design. Perfect for office or evening.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['White', 'Black', 'Navy', 'Burgundy']
  },
  {
    id: '10',
    name: 'Knit Cardigan',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Cozy knit cardigan perfect for layering. Soft and comfortable.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Gray', 'Pink', 'Navy']
  },
  {
    id: '11',
    name: 'Midi Skirt',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Elegant midi skirt with a flowing silhouette. Versatile and chic.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Navy', 'Burgundy', 'Olive']
  },
  {
    id: '12',
    name: 'Crop Top',
    price: 34.99,
    originalPrice: 44.99,
    image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&h=600&fit=crop',
    category: 'women',
    description: 'Trendy crop top with a modern fit. Perfect for casual outings.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['White', 'Black', 'Pink', 'Yellow']
  },
  {
    id: '13',
    name: 'Stylish Fashion Item',
    price: 54.99,
    image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?cs=srgb&dl=pexels-olly-842811.jpg&fm=jpg',
    category: 'women',
    description: 'Elegant and stylish fashion piece that adds sophistication to any wardrobe.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Various']
  },
];
