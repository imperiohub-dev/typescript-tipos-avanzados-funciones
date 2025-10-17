import type { Product } from './product.model.js';

// Imit permite excluir campos
export interface CreateProductDto
  extends Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'category'> {
  categoryId: string;
}
// pick permite seleccionar campos
type example = Pick<Product, 'color' | 'description'>;
// partial permite que todos los campos sean opcionales
export interface UpdateProductDto extends Partial<CreateProductDto> {}
// required permite que todos los campos sean obligatorios
type example2 = Required<Product>;
/**
 *  readonly hace que todos los campos sean de solo lectura
 * partial hace que todos los campos sean opcionales
 * omit excluye los campos indicados en este caso 'tags'
 * luego se vuelve a definir tags como un arreglo de solo lectura
 * para que no se puedan hacer modificaciones al arreglo como push, pop, etc.
 */
export interface FindProductDto
  extends Readonly<Partial<Omit<Product, 'tags'>>> {
  readonly tags: ReadonlyArray<string>;
}

type example3 = Readonly<Product>;
