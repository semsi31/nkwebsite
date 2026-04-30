import { AboutContent } from "@/components/about/AboutContent";
import { getAboutPage } from "@/lib/supabase/aboutPage";

export default async function AboutPage() {
  const content = await getAboutPage();

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
      <AboutContent
        imageAlt={content.imageAlt}
        imageOverlayText={content.imageOverlayText}
        imageUrl={content.imageUrl}
        mainDescription={content.mainDescription}
        mainTitle={content.mainTitle}
      />
    </section>
  );
}
