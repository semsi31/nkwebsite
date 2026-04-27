import { Mail, MessageCircle, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { createContactMessageAction } from "@/app/iletisim/actions";
import { ContactForm } from "@/components/contact/ContactForm";

const contactItems: Array<{
  title: string;
  value: string;
  text: string;
  actionText: string;
  href: string;
  Icon: LucideIcon;
  iconClassName: string;
  buttonClassName: string;
  external?: boolean;
}> = [
  {
    title: "Telefon",
    value: "0534 304 11 31",
    text: "Ürün bilgisi ve kurumsal tedarik talepleriniz için bizi arayabilirsiniz.",
    actionText: "Telefonla ara",
    href: "tel:05343041131",
    Icon: Phone,
    iconClassName: "bg-cyan-50 text-cyan-700",
    buttonClassName: "bg-slate-900 hover:bg-slate-800"
  },
  {
    title: "WhatsApp",
    value: "0534 304 11 31",
    text: "Ürün grupları, katalog ve toplu alım talepleriniz için WhatsApp üzerinden hızlıca iletişime geçebilirsiniz.",
    actionText: "WhatsApp ile iletişime geç",
    href: "https://wa.me/905343041131",
    Icon: MessageCircle,
    iconClassName: "bg-emerald-50 text-emerald-600",
    buttonClassName: "bg-emerald-500 hover:bg-emerald-600",
    external: true
  },
  {
    title: "E-posta",
    value: "nk.hijyen@hotmail.com",
    text: "Ürün ve teklif taleplerinizi e-posta üzerinden bize iletebilirsiniz.",
    actionText: "Mail gönder",
    href: "mailto:nk.hijyen@hotmail.com",
    Icon: Mail,
    iconClassName: "bg-cyan-50 text-cyan-700",
    buttonClassName: "bg-cyan-600 hover:bg-cyan-700"
  }
];

export default async function ContactPage() {
  return (
    <section className="py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.Icon;

            return (
              <article
                className="flex h-full min-h-[260px] flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md md:p-8"
                key={item.title}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconClassName}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <p className="mt-6 text-sm font-semibold tracking-wide text-cyan-700">{item.title}</p>
                <p className="mt-3 text-xl font-bold text-slate-950">{item.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                <a
                  className={`mt-auto inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${item.buttonClassName}`}
                  href={item.href}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  target={item.external ? "_blank" : undefined}
                >
                  {item.actionText}
                </a>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <ContactForm onSubmit={createContactMessageAction} />
        </div>
      </div>
    </section>
  );
}
