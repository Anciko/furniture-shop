export interface NavItem {
  title: string;
  href?: string;
  description?: string;
}
export interface NavItemWithChildren extends NavItem {
  card?: NavItemWithChildren[];
  menu?: NavItemWithChildren[];
}

export type MainNavItem = NavItemWithChildren;

export type Image = {
  id: number;
  path: string;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  images: Image[];
  categoryId: string;
  price: number;
  discount: number;
  rating: number;
  inventory: number;
  status: string;
};

export type Post = {
  id: string | number;
  author: string;
  title: string;
  content: string;
  image: Image | Image[];
  body: string;
  updated_at: string;
  tags: string[];
};
