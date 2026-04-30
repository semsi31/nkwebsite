import { AboutContent } from "@/components/about/AboutContent";
import { AboutHero } from "@/components/about/AboutHero";
import { getAboutPage } from "@/lib/supabase/aboutPage";

export default async function AboutPage() {
  const content = await getAboutPage();

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <AboutHero eyebrow={content.eyebrow} subtitle={content.subtitle} title={content.title} />
      <AboutContent
        imageAlt={content.imageAlt}
        imageUrl={content.imageUrl}
        mainDescription={content.mainDescription}
        mainTitle={content.mainTitle}
      />
    </section>
  );
}
