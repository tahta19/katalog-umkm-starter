import { useEffect, useState } from "react";
import { Minus, Plus, X, FilePenLine, CheckCircle2 } from "lucide-react";
import { formatRupiah, generateWhatsAppUrl } from "../utils/whatsapp";

const GAS_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbxgMYfpMCZcSMMvZNBJVifZxRybTlhljdS-MUP2ztiyR8KhL_oGIj1iGkb8rwIj1fp_/exec";

export function OrderModal({ product, onClose }) {
  const [qty, setQty] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [deliveryDatetime, setDeliveryDatetime] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset semua state saat modal dibuka untuk produk baru
  useEffect(() => {
    if (product) {
      setQty(product.minOrder);
      setIsSubmitting(false);
      setIsSuccess(false);
    }
  }, [product]);

  if (!product) return null;

  const totalPrice = product.price * qty;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;
    setIsSubmitting(true);

    const orderData = {
      nama: customerName,
      paket: product.name,
      qty: `${qty} ${product.unit}`,
      total: formatRupiah(totalPrice),
      jadwal: deliveryDatetime.replace("T", " "),
      alamat: deliveryAddress,
      catatan: note || "-",
    };

    const waUrl = generateWhatsAppUrl({
      customerName,
      productName: product.name,
      price: product.price,
      qty,
      unit: product.unit,
      deliveryDatetime,
      deliveryAddress,
      note,
    });

    try {
      await fetch(GAS_WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(orderData),
      });
    } catch (err) {
      console.error("Gagal simpan ke Google Sheets:", err);
    } finally {
      setIsSubmitting(false);
    }

    // Tampilkan konfirmasi sukses di dalam modal
    setIsSuccess(true);

    // Beri jeda sebentar supaya user melihat konfirmasi sebelum WA terbuka & modal ditutup
    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setCustomerName("");
      setDeliveryDatetime("");
      setDeliveryAddress("");
      setNote("");
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-scrim/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-lg sm:rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant shadow-xl p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-sm mb-4">
          <div>
            <h2
              id="order-modal-title"
              className="font-headline text-[20px] font-bold text-on-surface"
            >
              Detail Pesanan Catering
            </h2>
            <p className="font-body text-[12px] text-on-surface-variant">
              Lengkapi jadwal &amp; alamat pengantaran untuk kirim ke WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pesanan"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center text-center py-8 gap-3">
            <CheckCircle2 className="w-12 h-12 text-secondary" aria-hidden="true" />
            <h3 className="font-headline text-[18px] font-bold text-on-surface">
              Pesanan Berhasil Dicatat!
            </h3>
            <p className="font-body text-[14px] text-on-surface-variant">
              Data pesananmu sudah masuk ke sistem. Mengarahkan ke WhatsApp...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
            {/* Selected Catering Package + Quantity Stepper */}
            <div className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-md bg-surface-container-low border border-outline-variant">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 rounded-sm object-cover shrink-0 bg-surface-container"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[14px] font-semibold text-on-surface truncate">
                    {product.name}
                  </span>
                  <span className="font-body text-[12px] text-on-surface-variant tabular-nums">
                    {formatRupiah(product.price)} / {product.unit}
                  </span>
                  <span className="font-body text-[12px] text-on-badge-container">
                    Min. {product.minOrder} {product.unit}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-gutter-xs bg-surface-container-lowest border border-outline-variant rounded-full p-1 shrink-0">
                <button
                  type="button"
                  aria-label="Kurangi jumlah"
                  onClick={() =>
                    setQty((prev) => Math.max(product.minOrder, prev - 1))
                  }
                  disabled={qty <= product.minOrder}
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-label text-[14px] font-bold text-on-surface w-8 text-center tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Tambah jumlah"
                  onClick={() => setQty((prev) => Math.min(500, prev + 1))}
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Name Input */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] font-bold text-on-surface">
                Nama Pemesan
              </span>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Ibu Ratna / PT Maju Jaya"
                className="w-full px-3.5 py-2 rounded-md bg-surface-container-lowest border border-outline-variant text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            {/* Delivery Date & Time Picker */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] font-bold text-on-surface">
                Tanggal &amp; Jam Pengantaran
              </span>
              <input
                type="datetime-local"
                required
                value={deliveryDatetime}
                onChange={(e) => setDeliveryDatetime(e.target.value)}
                className="w-full px-3.5 py-2 rounded-md bg-surface-container-lowest border border-outline-variant text-[14px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            {/* Delivery Address */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] font-bold text-on-surface">
                Alamat Lengkap Pengantaran
              </span>
              <textarea
                rows={2}
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Jalan, nomor rumah/gedung, patokan, kecamatan..."
                className="w-full px-3.5 py-2 rounded-md bg-surface-container-lowest border border-outline-variant text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors resize-none"
              />
            </label>

            {/* Notes */}
            <label className="flex flex-col gap-1 w-full">
              <span className="font-label text-[12px] font-bold text-on-surface">
                Catatan (Opsional)
              </span>
              <div className="relative flex items-center">
                <FilePenLine
                  className="w-4 h-4 text-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Level pedas sedang, sambal dipisah"
                  className="w-full pl-9 pr-3.5 py-2 rounded-md bg-surface-container-lowest border border-outline-variant text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                />
              </div>
            </label>

            {/* Calculated Total */}
            <div className="flex items-center justify-between pt-2 mt-1 border-t border-outline-variant">
              <span className="font-body text-[14px] text-on-surface-variant">
                Estimasi Total
              </span>
              <span className="font-headline text-[20px] text-primary font-bold tabular-nums">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            {/* WhatsApp CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-secondary text-on-secondary hover:opacity-90 active:scale-95 disabled:opacity-60 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              <svg
                className="w-5 h-5 shrink-0 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.078-1.328-5.094-4.438-5.25-4.641-.156-.203-1.25-1.672-1.25-3.188s.797-2.266 1.078-2.578c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.141.078.797-.172 1.5z" />
              </svg>
              <span className="font-label text-[14px] font-bold">
                {isSubmitting ? "Menyimpan Pesanan..." : "Kirim Pesanan ke WhatsApp"}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}