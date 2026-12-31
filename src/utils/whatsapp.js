import { BUSINESS_CONFIG } from "../config/businessConfig";

export function formatRupiah(amount) {
  return `Rp${new Intl.NumberFormat("id-ID").format(amount)}`;
}

export function generateWhatsAppUrl({
  customerName,
  productName,
  price,
  qty,
  unit,
  deliveryDatetime,
  deliveryAddress,
  note,
}) {
  const total = formatRupiah(price * qty);

  const lines = [
    BUSINESS_CONFIG.orderPrefix,
    `Nama: ${customerName.trim()}`,
    `Paket: ${productName}`,
    `Qty: ${qty} ${unit}`,
    `Total: ${total}`,
    `Jadwal Antar: ${deliveryDatetime.replace("T", " ")}`,
    `Alamat: ${deliveryAddress.trim()}`,
    `Catatan: ${note?.trim() || "-"}`,
  ];

  const message = lines.join("\n");
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}