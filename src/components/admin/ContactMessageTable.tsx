"use client";

import { useState, useTransition } from "react";
import type { ContactMessageAdminActionState } from "@/app/admin/(protected)/messages/actions";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import type { ContactMessage } from "@/types/contactMessage";

type ContactMessageTableProps = {
  messages: ContactMessage[];
  onDelete: (id: string) => Promise<ContactMessageAdminActionState>;
  onMarkAsRead: (id: string) => Promise<ContactMessageAdminActionState>;
};

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

export function ContactMessageTable({ messages, onDelete, onMarkAsRead }: ContactMessageTableProps) {
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [workingId, setWorkingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isPending, startTransition] = useTransition();
  const selectedMessage = messages.find((item) => item.id === selectedMessageId);

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
  }

  function handleMarkAsRead(contactMessage: ContactMessage) {
    setWorkingId(contactMessage.id);

    startTransition(async () => {
      const result = await onMarkAsRead(contactMessage.id);
      setWorkingId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  function handleDelete(contactMessage: ContactMessage) {
    const confirmed = window.confirm(`${contactMessage.name} tarafından gönderilen mesaj silinsin mi?`);

    if (!confirmed) {
      return;
    }

    setWorkingId(contactMessage.id);

    startTransition(async () => {
      const result = await onDelete(contactMessage.id);
      setWorkingId(null);
      setSelectedMessageId(null);
      showMessage(result.message, result.success ? "success" : "error");
    });
  }

  return (
    <div className="space-y-4">
      {message ? (
        <p className={`rounded-xl px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-cyan-200 bg-white p-6 text-center text-sm text-slate-600">
          Henüz iletişim mesajı bulunmuyor.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-cyan-50/70 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Gönderen</th>
                  <th className="px-4 py-3 font-semibold">Telefon</th>
                  <th className="px-4 py-3 font-semibold">E-posta</th>
                  <th className="px-4 py-3 font-semibold">Mesaj</th>
                  <th className="px-4 py-3 font-semibold">Tarih</th>
                  <th className="px-4 py-3 font-semibold">Durum</th>
                  <th className="px-4 py-3 font-semibold">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {messages.map((contactMessage) => (
                  <tr key={contactMessage.id} className="align-top transition hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-900">{contactMessage.name}</td>
                    <td className="px-4 py-3 text-slate-600">{contactMessage.phone || "-"}</td>
                    <td className="px-4 py-3 text-slate-600">{contactMessage.email || "-"}</td>
                    <td className="px-4 py-3">
                      <button
                        className="line-clamp-2 max-w-xs text-left text-slate-600 transition hover:text-cyan-700"
                        onClick={() => setSelectedMessageId(contactMessage.id)}
                        type="button"
                      >
                        {contactMessage.message}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(contactMessage.created_at)}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${contactMessage.is_read ? "bg-slate-100 text-slate-700" : "bg-emerald-50 text-emerald-700"}`}>
                        {contactMessage.is_read ? "Okundu" : "Yeni"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          onClick={() => setSelectedMessageId(contactMessage.id)}
                          type="button"
                        >
                          Detay
                        </button>
                        {!contactMessage.is_read ? (
                          <button
                            className="rounded-lg border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={isPending && workingId === contactMessage.id}
                            onClick={() => handleMarkAsRead(contactMessage)}
                            type="button"
                          >
                            Okundu
                          </button>
                        ) : null}
                        <button
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={isPending && workingId === contactMessage.id}
                          onClick={() => handleDelete(contactMessage)}
                          type="button"
                        >
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminDrawer
        description={selectedMessage ? `${selectedMessage.name} tarafından gönderildi.` : undefined}
        isOpen={selectedMessage !== undefined}
        onClose={() => setSelectedMessageId(null)}
        title="Mesaj Detayı"
      >
        {selectedMessage ? (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Gönderen</p>
              <p className="mt-1 font-bold text-slate-950">{selectedMessage.name}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Telefon</p>
                <p className="mt-1 text-slate-700">{selectedMessage.phone || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">E-posta</p>
                <p className="mt-1 text-slate-700">{selectedMessage.email || "-"}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tarih</p>
              <p className="mt-1 text-slate-700">{formatDate(selectedMessage.created_at)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Mesaj</p>
              <p className="mt-2 whitespace-pre-line rounded-2xl bg-slate-50 p-4 leading-7 text-slate-700">{selectedMessage.message}</p>
            </div>
          </div>
        ) : null}
      </AdminDrawer>
    </div>
  );
}
