import {
  deleteContactMessageAction,
  markContactMessageAsReadAction
} from "@/app/admin/(protected)/messages/actions";
import { ContactMessageTable } from "@/components/admin/ContactMessageTable";
import { getAdminContactMessages } from "@/lib/supabase/contactMessages";
import type { ContactMessage } from "@/types/contactMessage";

async function loadMessages(): Promise<ContactMessage[]> {
  try {
    return await getAdminContactMessages();
  } catch {
    return [];
  }
}

export default async function AdminMessagesPage() {
  const messages = await loadMessages();

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Mesajlar</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">İletişim mesajları</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Public iletişim formundan gelen talepleri buradan görüntüleyin, okundu olarak işaretleyin veya silin.
        </p>
      </div>

      <ContactMessageTable
        messages={messages}
        onDelete={deleteContactMessageAction}
        onMarkAsRead={markContactMessageAsReadAction}
      />
    </section>
  );
}
