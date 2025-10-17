import { faker } from '@faker-js/faker';
import type { Product } from './product.model.js';
import type {
  CreateProductDto,
  UpdateProductDto,
  FindProductDto,
} from './product.dto.js';

export const products: Product[] = [];

export const addProduct = (data: CreateProductDto): Product => {
  const newProduct = {
    ...data,
    id: faker.string.uuid(),
    title: data.title,
    createdAt: faker.date.recent(),
    updatedAt: faker.date.recent(),
    category: {
      id: data.categoryId,
      name: faker.commerce.department(),
      createdAt: faker.date.recent(),
      updatedAt: faker.date.recent(),
    },
  };
  products.push(newProduct);
  return newProduct;
};

export const updateProduct = (
  id: Product['id'], // si en el modelo id es string, aqui tambien lo sera o cualquier otro tipo
  changes: UpdateProductDto
): Product => {
  const index = products.findIndex((item) => item.id === id);
  const prevData = products[index];
  // este error no es importante porque lo que se busca explicar aqui es el uso de Partial
  // en un entorno real habria un ORM y no products[index] = { ... } directamente en mi caso
  products[index] = {
    ...prevData,
    ...changes,
  };
  return products[index];
};

export const findProducts = (dto: FindProductDto): Product[] => {
  // code
  // dto.color = 'blue';
  // dto.isNew = true;
  // dto.tags = [];
  // dto.tags?.pop();
  // dto.tags?.push();
  return products;
};
