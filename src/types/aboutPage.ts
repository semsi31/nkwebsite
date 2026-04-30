export type AboutPageRow = {
  id: string;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  main_title: string | null;
  main_description: string | null;
  image_url: string | null;
  image_alt: string | null;
  image_overlay_text: string | null;
  highlight_title: string | null;
  highlight_description: string | null;
  feature_1_title: string | null;
  feature_1_description: string | null;
  feature_2_title: string | null;
  feature_2_description: string | null;
  feature_3_title: string | null;
  feature_3_description: string | null;
  feature_4_title: string | null;
  feature_4_description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type ResolvedAboutPage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  mainTitle: string;
  mainDescription: string;
  imageUrl: string | null;
  imageAlt: string;
  imageOverlayText: string | null;
};
