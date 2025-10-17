import { faker } from '@faker-js/faker';
import { Product } from '../types';

export const addProduct = (data: CreateProductDto): Product => {
  // Validaciones simples
  if (!data.title) throw new Error('CreateProductDto.title es obligatorio');
  if (data.stock == null) throw new Error('CreateProductDto.stock es obligatorio');

  const newProduct: Product = {
    id: faker.string.uuid(),
    title: data.title,
    description: data.description ?? '',
    image: data.image ?? '',
    color: data.color ?? '',
    price: data.price ?? 0,
    size: (data as any).size, // ajustar según tu type Sizes
    isNew: data.isNew ?? false,
    tags: data.tags ?? [],
    stock: data.stock,
    createdAt: faker.date.recent(),
    updatedAt: faker.date.recent(),
    category: {
      id: data.categoryId ?? faker.string.uuid(),
      name: faker.commerce.department(),
      createdAt: faker.date.recent(),
      updatedAt: faker.date.recent(),
    },
  };

  products.push(newProduct);
  return newProduct;
};