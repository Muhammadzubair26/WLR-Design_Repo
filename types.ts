export type Category = 
  | 'Youtube' 
  | 'Books' 
  | 'Inspiration' 
  | 'Tools' 
  | 'Learning' 
  | 'Community' 
  | 'Freebies' 
  | 'Blogs';

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  category: Category;
  tags: string[];
  image: string;
  featured?: boolean;
}

export interface CategoryMeta {
  id: Category;
  label: string;
  description: string;
  iconName: string;
}