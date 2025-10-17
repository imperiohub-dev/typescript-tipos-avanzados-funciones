type Sizes = 'S' | 'M' | 'L' | 'XL';
type userId = string | number;
/** La diferencia de type y interface es que la primera se utiliza para definir
 * tipos primitivos o uniones de tipos, mientras que la segunda se utiliza para
 * definir la forma de un objeto.
 * pero interface permite la herencia mediante la palabra reservada extends.
 * */
interface Product {
  id: string | number;
  title: string;
  createdAt: Date;
  stock: number;
  size?: Sizes;
}

const products: Product[] = [];

products.push({
  id: '1',
  title: 'p1',
  createdAt: new Date(),
  stock: 90,
});

const addProduct = (data: Product) => {
  products.push(data);
};
