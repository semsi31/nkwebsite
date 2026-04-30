import { createContactMessageAction } from "@/app/iletisim/actions";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export default function ContactRequestPage() {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          description="Ürün, katalog ve kurumsal tedarik talepleriniz için formu doldurun, size en kısa sürede dönüş yapalım."
          eyebrow="İletişim formu"
          title="Bize Ulaşın"
        />

        <ContactForm onSubmit={createContactMessageAction} />
      </div>
    </section>
  );
}
