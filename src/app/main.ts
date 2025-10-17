import { faker } from '@faker-js/faker';

import {
  addProduct,
  products,
  updateProduct,
  findProducts,
} from './products/product.service.js';

for (let index = 0; index < 50; index++) {
  addProduct({
    // id: faker.string.uuid(),
    description: faker.commerce.productDescription(),
    image: faker.image.url(),
    color: faker.color.human(),
    size: faker.helpers.arrayElement(['S', 'M', 'L', 'XL'] as const),
    price: parseInt(faker.commerce.price(), 10),
    isNew: faker.datatype.boolean(),
    tags: faker.helpers.arrayElements(
      ['fashion', 'summer', 'winter', 'sport', 'casual', 'elegant'],
      3
    ),
    title: faker.commerce.productName(),
    // createdAt: faker.date.recent(),
    // updatedAt: faker.date.recent(),
    stock: faker.number.int({ min: 0, max: 100 }),
    categoryId: faker.string.uuid(),
    // category: {
    //   id: faker.string.uuid(),
    //   name: faker.commerce.department(),
    //   createdAt: faker.date.recent(),
    //   updatedAt: faker.date.recent(),
    // },
  });
}

console.log(products);
const product = products[0];
if (!product) {
  console.warn('No hay productos para actualizar');
} else {
  updateProduct(product.id, {
    title: 'New title',
    stock: 80,
  });
}

findProducts({
  stock: 10,
  color: 'red',
  createdAt: new Date(),
  isNew: true,
  tags: ['as', 'as'],
});
