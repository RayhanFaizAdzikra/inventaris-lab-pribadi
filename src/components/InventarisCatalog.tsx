"use client";

import { useMemo, useState } from "react";
import { KondisiBarang } from "@prisma/client";
import type { BarangItem } from "@/app/actions";
import { BarangRowEdit } from "@/components/BarangRowEdit";

function KondisiBadge({ kondisi }: { kondisi: KondisiBarang }) {
  if (kondisi === KondisiBarang.BAIK) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Baik
      </span>
    );
  }
  if (kondisi === KondisiBarang.RUSAK_RINGAN) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Rusak Ringan
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 ring-1 ring-rose-200/80">
      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
      Rusak Berat
    </span>
  );
}

export function InventarisCatalog({ items }: { items: BarangItem[] }) {
  const [search, setSearch] = useState("");
  const [filterKondisi, setFilterKondisi] = useState<"ALL" | KondisiBarang>("ALL");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchKondisi =
        filterKondisi === "ALL" ? true : item.kondisi === filterKondisi;
      const matchQuery =
        !q ||
        item.nama.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q) ||
        (item.lokasi ?? "").toLowerCase().includes(q);
      return matchKondisi && matchQuery;
    });
  }, [items, search, filterKondisi]);

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white shadow-xs">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Daftar Barang
          </h2>
          <p className="text-xs text-slate-500">
            Menampilkan {filtered.length} dari {items.length} item
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, kategori, lokasi..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white sm:w-56"
          />
          <select
            value={filterKondisi}
            onChange={(e) =>
              setFilterKondisi(e.target.value as "ALL" | KondisiBarang)
            }
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-700 outline-none focus:border-indigo-400"
          >
            <option value="ALL">Semua Kondisi</option>
            <option value="BAIK">Baik</option>
            <option value="RUSAK_RINGAN">Rusak Ringan</option>
            <option value="RUSAK_BERAT">Rusak Berat</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3.5">Nama Barang</th>
              <th className="px-4 py-3.5">Kategori</th>
              <th className="px-4 py-3.5">Jumlah</th>
              <th className="px-4 py-3.5">Kondisi</th>
              <th className="px-4 py-3.5">Lokasi</th>
              <th className="px-6 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-sm text-slate-400"
                >
                  Tidak ada barang yang cocok dengan filter.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {item.nama}
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.kategori}</td>
                  <td className="px-4 py-4 tabular-nums text-slate-700">
                    {item.jumlah}
                  </td>
                  <td className="px-4 py-4">
                    <KondisiBadge kondisi={item.kondisi} />
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {item.lokasi ?? "—"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <BarangRowEdit item={item} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}