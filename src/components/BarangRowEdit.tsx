"use client";

import { useState, useTransition } from "react";
import { KondisiBarang } from "@prisma/client";
import {
  deleteBarangAction,
  updateBarangAction,
  type BarangItem,
} from "@/app/actions";

export function BarangRowEdit({ item }: { item: BarangItem }) {
  const [editing, setEditing] = useState(false);
  const [nama, setNama] = useState(item.nama);
  const [kategori, setKategori] = useState(item.kategori);
  const [jumlah, setJumlah] = useState(item.jumlah);
  const [kondisi, setKondisi] = useState<KondisiBarang>(item.kondisi);
  const [lokasi, setLokasi] = useState(item.lokasi ?? "");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    const fd = new FormData();
    fd.set("nama", nama);
    fd.set("kategori", kategori);
    fd.set("jumlah", String(jumlah));
    fd.set("kondisi", kondisi);
    fd.set("lokasi", lokasi);

    startTransition(async () => {
      const res = await updateBarangAction(item.id, fd);
      setFeedback(res.message);
      if (res.ok) setEditing(false);
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const res = await deleteBarangAction(item.id);
      setFeedback(res.message);
    });
  }

  if (!editing) {
    return (
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="rounded-lg border border-indigo-200/80 bg-indigo-50/60 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100/70"
        >
          Edit
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={handleDelete}
          className="rounded-lg border border-rose-200/80 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100/70 disabled:opacity-50"
        >
          Hapus
        </button>
        {feedback && (
          <span className="text-[11px] text-slate-500">{feedback}</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      <input
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
      />
      <input
        value={kategori}
        onChange={(e) => setKategori(e.target.value)}
        className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
      />
      <input
        type="number"
        min={1}
        value={jumlah}
        onChange={(e) => setJumlah(Number(e.target.value) || 1)}
        className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
      />
      <select
        value={kondisi}
        onChange={(e) => setKondisi(e.target.value as KondisiBarang)}
        className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
      >
        <option value="BAIK">Baik</option>
        <option value="RUSAK_RINGAN">Rusak Ringan</option>
        <option value="RUSAK_BERAT">Rusak Berat</option>
      </select>
      <input
        value={lokasi}
        onChange={(e) => setLokasi(e.target.value)}
        placeholder="Lokasi"
        className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
      />
      <button
        type="button"
        disabled={isPending}
        onClick={handleSave}
        className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        Simpan
      </button>
      <button
        type="button"
        onClick={() => setEditing(false)}
        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 transition hover:bg-slate-50"
      >
        Batal
      </button>
    </div>
  );
}