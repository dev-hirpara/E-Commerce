import { faker } from '@faker-js/faker';
import { Product } from '../types';

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty'];

export const generateMockProducts = (): Product[] => {
  const products: Product[] = [];
  
  for (let i = 0; i < 50; i++) {
    products.push({
      id: faker.string.uuid(),
      name: faker.commerce.productName(),
      price: parseFloat(faker.commerce.price({ min: 10, max: 500 })),
      category: faker.helpers.arrayElement(categories),
      image: `https://picsum.photos/300/300?random=${i}`,
      description: faker.commerce.productDescription(),
      rating: parseFloat(faker.number.float({ min: 3.0, max: 5.0 }).toFixed(1)),
      stock: faker.number.int({ min: 0, max: 100 })
    });
  }
  
  return products;
};

export const mockProducts = generateMockProducts();
