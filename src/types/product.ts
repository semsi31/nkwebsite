export type Product = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  short_description: string | null;
  description: string;
  image_url: string | null;
  gallery_urls: string[];
  brand_name: string | null;
  brand_logo_url: string | null;
  sort_order: number;
  is_featured: boolean;
  show_in_catalog: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
