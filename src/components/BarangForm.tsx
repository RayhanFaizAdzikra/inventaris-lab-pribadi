"use client";

import { useActionState, useEffect, useRef } from "react";
import { createBarangAction, type ActionState } from "@/app/actions";

const initialState: ActionState | null = null;

export function BarangForm() {
  const [state, formAction, pending] = useActionState(
    createBarangAction,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            Tambah Barang Lab
          </h2>
          <p className="text-xs text-slate-500">
            Catat alat, kategori, jumlah, kondisi, dan lokasi penyimpanan.
          </p>
        </div>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 ring-1 ring-indigo-200/70">
          Form Input
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Nama Barang
          </label>
          <input
            name="nama"
            required
            placeholder="Oscilloscope"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>

        <div className="lg:col-span-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Kategori
          </label>
          <input
            name="kategori"
            required
            placeholder="Elektronika"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>

        <div className="lg:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Jumlah
          </label>
          <input
            name="jumlah"
            type="number"
            min={1}
            defaultValue={1}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>

        <div className="lg:col-span-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Kondisi
          </label>
          <select
            name="kondisi"
            defaultValue="BAIK"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
          >
            <option value="BAIK">Baik</option>
            <option value="RUSAK_RINGAN">Rusak Ringan</option>
            <option value="RUSAK_BERAT">Rusak Berat</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-12">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Lokasi Penyimpanan
          </label>
          <input
            name="lokasi"
            placeholder="Opsional — mis. Rak B2, Lemari A1"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : "Simpan Barang"}
        </button>

        {state?.message && (
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
              state.ok
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80"
                : "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80"
            }`}
          >
            {state.message}
          </span>
        )}
      </div>
    </form>
  );
}