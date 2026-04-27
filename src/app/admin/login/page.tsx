import Image from "next/image";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-300/50">
        <div className="flex items-center gap-3">
          <Image
            alt="NK Hijyen"
            className="h-12 w-12 rounded-2xl object-contain shadow-sm"
            height={48}
            priority
            src="/logo.jpg"
            width={48}
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">NK Hijyen</p>
            <h1 className="text-2xl font-bold text-slate-950">Yönetim Paneli</h1>
          </div>
        </div>
        <p className="mt-5 text-sm leading-6 text-slate-600">
          Yönetim paneline erişmek için admin hesabınızla giriş yapın.
        </p>

        <AdminLoginForm />
      </div>
    </section>
  );
}
