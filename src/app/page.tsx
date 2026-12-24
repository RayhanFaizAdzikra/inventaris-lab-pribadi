import { KondisiBarang } from "@prisma/client";
import { BarangForm } from "@/components/BarangForm";
import { InventarisCatalog } from "@/components/InventarisCatalog";
import { listBarangAction } from "@/app/actions";
import { hasDatabaseUrl } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const items = await listBarangAction();
  const dbConnected = hasDatabaseUrl();

  const totalUnit = items.reduce((acc, cur) => acc + cur.jumlah, 0);
  const baikCount = items.filter((i) => i.kondisi === KondisiBarang.BAIK).length;
  const rusakCount = items.filter((i) => i.kondisi !== KondisiBarang.BAIK).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-6">
      <header className="relative overflow-hidden rounded-2xl border border-indigo-100/90 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 text-white shadow-sm sm:flex sm:items-center sm:justify-between">
        <div className="relative space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-300">
            Workspace · Lab Equipment
          </p>
          <h1 className="text-2xl font-bold tracking-tight">
            Inventaris Lab Pribadi
          </h1>
          <p className="text-sm text-slate-300">
            Manajemen stok peralatan, status kondisi, dan lokasi rak secara rapi.
          </p>
        </div>

        <div className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-xs sm:mt-0">
          <span
            className={`h-2 w-2 rounded-full ${
              dbConnected ? "bg-emerald-400" : "bg-sky-400"
            }`}
          />
          {dbConnected ? "PostgreSQL Terhubung" : "Mode Lokal (Tanpa DB)"}
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/90 border-t-2 border-t-indigo-500 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Total Item</p>
          <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {items.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/90 border-t-2 border-t-teal-500 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Total Unit Fisik</p>
          <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {totalUnit}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/90 border-t-2 border-t-amber-500 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">
            Kondisi Baik / Perlu Cek
          </p>
          <p className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            <span className="text-emerald-700">{baikCount}</span>{" "}
            <span className="text-sm font-medium text-slate-400">
              / {rusakCount}
            </span>
          </p>
        </div>
      </section>

      <BarangForm />
      <InventarisCatalog items={items} />
    </main>
  );
}