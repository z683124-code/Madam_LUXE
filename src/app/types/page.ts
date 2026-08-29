export type CategoryType = 'all' | 'kiyim' | 'koylak' | 'oyoqkiyim' | 'sumka';

export interface Product {
  id: number;
  title: string;
  category: 'kiyim' | 'koylak' | 'oyoqkiyim' | 'sumka';
  categoryName: string;
  image: string;
}