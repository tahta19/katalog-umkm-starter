import { SearchX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm">
      <div className="w-12 h-12 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center">
        <SearchX className="w-6 h-6" aria-hidden="true" />
      </div>
      <p className="font-title text-[14px] font-semibold text-on-surface">
        Paket catering tidak ditemukan
      </p>
      <p className="font-body text-[12px] text-on-surface-variant">
        Coba kata kunci lain atau pilih kategori Semua.
      </p>
    </div>
  );
}