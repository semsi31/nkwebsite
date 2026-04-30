import { Mail, MessageCircle, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { phoneHref, whatsappUrl } from "@/lib/contact";
import { getSiteSettings } from "@/lib/supabase/siteSettings";
import type { SiteSettings } from "@/types/siteSettings";

type ContactItem = {
  title: string;
  value: string;
  text: string;
  actionText: string;
  href: string;
  Icon: LucideIcon | typeof InstagramIcon;
  iconClassName: string;
  buttonClassName: string;
  external?: boolean;
};

async function loadSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await getSiteSettings();
  } catch {
    return null;
  }
}

function getContactItems(settings: SiteSettings | null): ContactItem[] {
  const items: ContactItem[] = [];
  const phoneLink = phoneHref(settings?.phone);
  const whatsappLink = whatsappUrl(settings?.whatsapp_phone);

  if (settings?.phone && phoneLink) {
    items.push({
      title: "Telefon",
      value: settings.phone,
      text: "Ürün bilgisi ve kurumsal tedarik talepleriniz için bizi arayabilirsiniz.",
      actionText: "Telefonla ara",
      href: phoneLink,
      Icon: Phone,
      iconClassName: "bg-cyan-50 text-cyan-700",
      buttonClassName: "bg-slate-900 hover:bg-slate-800"
    });
  }

  if (settings?.whatsapp_phone && whatsappLink) {
    items.push({
      title: "WhatsApp",
      value: settings.whatsapp_phone,
      text: "Ürün grupları, katalog ve toplu alım talepleriniz için WhatsApp üzerinden hızlıca iletişime geçebilirsiniz.",
      actionText: "WhatsApp ile ulaş",
      href: whatsappLink,
      Icon: MessageCircle,
      iconClassName: "bg-emerald-50 text-emerald-600",
      buttonClassName: "bg-emerald-500 hover:bg-emerald-600",
      external: true
    });
  }

  if (settings?.email) {
    items.push({
      title: "E-posta",
      value: settings.email,
      text: "Ürün ve teklif taleplerinizi e-posta üzerinden bize iletebilirsiniz.",
      actionText: "Mail gönder",
      href: `mailto:${settings.email}`,
      Icon: Mail,
      iconClassName: "bg-cyan-50 text-cyan-700",
      buttonClassName: "bg-cyan-600 hover:bg-cyan-700"
    });
  }

  if (settings?.instagram_url) {
    items.push({
      title: "Instagram",
      value: "Instagram",
      text: "Güncel ürün ve duyurularımızı takip edin.",
      actionText: "Instagram’a git",
      href: settings.instagram_url,
      Icon: InstagramIcon,
      iconClassName: "bg-pink-50 text-pink-600",
      buttonClassName: "bg-pink-600 hover:bg-pink-700",
      external: true
    });
  }

  return items;
}

function getGoogleMapsEmbedUrl(url: string | null | undefined): string | null {
  if (!url) {
    return null;
  }

  try {
    const parsedUrl = new URL(url);
    const isGoogleMapsEmbed =
      parsedUrl.protocol === "https:" &&
      (parsedUrl.hostname === "www.google.com" || parsedUrl.hostname === "google.com") &&
      parsedUrl.pathname.startsWith("/maps/embed");

    return isGoogleMapsEmbed ? url : null;
  } catch {
    return null;
  }
}

export default async function ContactPage() {
  const settings = await loadSiteSettings();
  const contactItems = getContactItems(settings);
  const address = settings?.address;
  const googleMapsUrl = settings?.google_maps_url;
  const googleMapsEmbedUrl = getGoogleMapsEmbedUrl(settings?.google_maps_embed_url);
  const hasLocation = Boolean(address || googleMapsUrl || googleMapsEmbedUrl);

  return (
    <section className="py-6 sm:py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          description="Telefon, WhatsApp, e-posta ve sosyal medya kanallarımızdan bize ulaşabilirsiniz."
          eyebrow="İletişim"
          title="İletişim bilgileri"
        />

        {contactItems.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((item) => {
              const Icon = item.Icon;

              return (
                <article
                  className="flex h-full min-h-[220px] flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:p-6"
                  key={item.title}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconClassName}`}>
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <p className="mt-6 text-sm font-semibold tracking-wide text-cyan-700">{item.title}</p>
                  <p className="mt-3 break-words text-lg font-bold text-slate-950 sm:text-xl">{item.value}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  <a
                    className={`mt-5 flex h-12 w-full items-center justify-center whitespace-nowrap rounded-xl px-5 text-sm font-semibold text-white transition ${item.buttonClassName}`}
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
        ) : !hasLocation ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-slate-950">İletişim bilgileri hazırlanıyor</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Telefon, e-posta ve konum bilgileri admin ayarlarından güncellendiğinde burada görünecektir.
            </p>
          </div>
        ) : null}

        {hasLocation ? (
          <section className="mx-auto mt-4 max-w-5xl rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:gap-7">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Adres ve yol tarifi</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950">Konum</h2>
              {address ? (
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{address}</p>
              ) : null}
              {googleMapsUrl ? (
                <a
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-cyan-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-800 sm:w-fit"
                  href={googleMapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Yol tarifi al
                </a>
              ) : null}
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl bg-white p-1 shadow-sm lg:mt-0">
              {googleMapsEmbedUrl ? (
                <iframe
                  allowFullScreen
                  className="h-[260px] w-full rounded-2xl sm:h-[320px]"
                  height="320"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={googleMapsEmbedUrl}
                  style={{ border: 0 }}
                  title="Google Maps konum önizlemesi"
                  width="100%"
                />
              ) : (
                <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_24%_22%,rgba(34,211,238,0.16),transparent_26%),radial-gradient(circle_at_78%_72%,rgba(16,185,129,0.14),transparent_30%),linear-gradient(135deg,rgba(248,250,252,0.96),rgba(255,255,255,0.92))] sm:min-h-[320px]">
                  <div className="absolute inset-0 opacity-45 bg-[linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:40px_40px]" />
                  <div className="absolute left-8 top-8 h-16 w-28 rounded-full border border-cyan-200/70" />
                  <div className="absolute bottom-8 right-8 h-20 w-32 rounded-full border border-emerald-200/70" />
                  <div className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur">
                    Google Maps konum önizlemesi
                  </div>
                  <div className="relative flex min-h-[260px] flex-col items-center justify-center px-4 pt-8 text-center sm:min-h-[320px] sm:px-6">
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-cyan-700 text-white shadow-xl shadow-cyan-900/25 ring-8 ring-cyan-100/80">
                      <span className="absolute -bottom-2 h-3 w-8 rounded-full bg-cyan-900/20 blur-sm" />
                      <svg
                        aria-hidden="true"
                        className="relative h-8 w-8"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                    {address ? (
                      <p className="mt-5 max-w-md rounded-2xl bg-white/80 px-4 py-3 text-sm font-medium leading-6 text-slate-700 shadow-sm backdrop-blur">
                        {address}
                      </p>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
}
