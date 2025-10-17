import type { Category } from './../categories/category.model.js';
import type { BaseModel } from '../base.model.js';

export type Sizes = 'S' | 'M' | 'L' | 'XL';
export interface Product extends BaseModel {
  title: string;
  stock: number;
  image: string;
  description: string;
  color: string;
  price: number;
  size: Sizes;
  category: Category;
  isNew: boolean;
  tags: string[];
}
