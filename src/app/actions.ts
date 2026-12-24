"use server";

import { revalidatePath } from "next/cache";
import { KondisiBarang } from "@prisma/client";
import { hasDatabaseUrl, prisma } from "@/lib/prisma";

export type ActionState = {
  ok: boolean;
  message: string;
};

export type BarangItem = {
  id: string;
  nama: string;
  kategori: string;
  jumlah: number;
  kondisi: KondisiBarang;
  lokasi: string | null;
};

const globalForStore = globalThis as unknown as {
  __inventarisFallback?: BarangItem[];
};

function getFallbackStore(): BarangItem[] {
  if (!globalForStore.__inventarisFallback) {
    globalForStore.__inventarisFallback = [
      {
        id: "seed-1",
        nama: "Multimeter Digital",
        kategori: "Elektronika",
        jumlah: 2,
        kondisi: KondisiBarang.BAIK,
        lokasi: "Lemari A1",
      },
      {
        id: "seed-2",
        nama: "Solder Station",
        kategori: "Perkakas",
        jumlah: 1,
        kondisi: KondisiBarang.RUSAK_RINGAN,
        lokasi: "Meja 2",
      },
    ];
  }
  return globalForStore.__inventarisFallback;
}

function parseKondisi(value: unknown): KondisiBarang {
  if (
    value === KondisiBarang.BAIK ||
    value === KondisiBarang.RUSAK_RINGAN ||
    value === KondisiBarang.RUSAK_BERAT
  ) {
    return value;
  }
  return KondisiBarang.BAIK;
}

export async function listBarangAction(): Promise<BarangItem[]> {
  if (!hasDatabaseUrl()) {
    return [...getFallbackStore()];
  }

  try {
    const rows = await prisma.barang.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      id: r.id,
      nama: r.nama,
      kategori: r.kategori,
      jumlah: r.jumlah,
      kondisi: r.kondisi,
      lokasi: r.lokasi,
    }));
  } catch {
    return [...getFallbackStore()];
  }
}

export async function createBarangAction(
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const nama = String(formData.get("nama") ?? "").trim();
  const kategori = String(formData.get("kategori") ?? "").trim();
  const jumlahRaw = Number(formData.get("jumlah") ?? 1);
  const jumlah = Number.isFinite(jumlahRaw) && jumlahRaw > 0 ? Math.floor(jumlahRaw) : 1;
  const kondisi = parseKondisi(formData.get("kondisi"));
  const lokasiRaw = String(formData.get("lokasi") ?? "").trim();
  const lokasi = lokasiRaw.length > 0 ? lokasiRaw : null;

  if (!nama || !kategori) {
    return { ok: false, message: "Nama dan kategori wajib diisi." };
  }

  if (!hasDatabaseUrl()) {
    const store = getFallbackStore();
    store.unshift({
      id: `local-${Date.now()}`,
      nama,
      kategori,
      jumlah,
      kondisi,
      lokasi,
    });
    revalidatePath("/");
    return { ok: true, message: "Barang ditambahkan (mode lokal tanpa DB)." };
  }

  try {
    await prisma.barang.create({
      data: { nama, kategori, jumlah, kondisi, lokasi },
    });
    revalidatePath("/");
    return { ok: true, message: "Barang berhasil disimpan." };
  } catch {
    return { ok: false, message: "Gagal menyimpan ke database." };
  }
}

export async function updateBarangAction(
  id: string,
  formData: FormData
): Promise<ActionState> {
  const nama = String(formData.get("nama") ?? "").trim();
  const kategori = String(formData.get("kategori") ?? "").trim();
  const jumlahRaw = Number(formData.get("jumlah") ?? 1);
  const jumlah = Number.isFinite(jumlahRaw) && jumlahRaw > 0 ? Math.floor(jumlahRaw) : 1;
  const kondisi = parseKondisi(formData.get("kondisi"));
  const lokasiRaw = String(formData.get("lokasi") ?? "").trim();
  const lokasi = lokasiRaw.length > 0 ? lokasiRaw : null;

  if (!nama || !kategori) {
    return { ok: false, message: "Nama dan kategori wajib diisi." };
  }

  if (!hasDatabaseUrl()) {
    const store = getFallbackStore();
    const idx = store.findIndex((item) => item.id === id);
    if (idx === -1) {
      return { ok: false, message: "Barang tidak ditemukan." };
    }
    store[idx] = { id, nama, kategori, jumlah, kondisi, lokasi };
    revalidatePath("/");
    return { ok: true, message: "Barang diperbarui (mode lokal)." };
  }

  try {
    await prisma.barang.update({
      where: { id },
      data: { nama, kategori, jumlah, kondisi, lokasi },
    });
    revalidatePath("/");
    return { ok: true, message: "Barang berhasil diperbarui." };
  } catch {
    return { ok: false, message: "Gagal memperbarui barang." };
  }
}

export async function deleteBarangAction(id: string): Promise<ActionState> {
  if (!hasDatabaseUrl()) {
    const store = getFallbackStore();
    const next = store.filter((item) => item.id !== id);
    globalForStore.__inventarisFallback = next;
    revalidatePath("/");
    return { ok: true, message: "Barang dihapus (mode lokal)." };
  }

  try {
    await prisma.barang.delete({ where: { id } });
    revalidatePath("/");
    return { ok: true, message: "Barang berhasil dihapus." };
  } catch {
    return { ok: false, message: "Gagal menghapus barang." };
  }
}
