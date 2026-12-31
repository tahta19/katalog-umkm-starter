import { useEffect, useState } from "react";
import { Minus, Plus, X, FilePenLine } from "lucide-react";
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

  useEffect(() => {
    if (product) {
      setQty(product.minOrder);
    }
  }, [product]);

  if (!product) return null;

  const totalPrice = product.price * qty;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    // 1. Kirim data pesanan ke Google Sheets (tab Data_Masuk) di background
    const orderData = {
      nama: customerName,
      paket: product.name,
      qty: `${qty} ${product.unit}`,
      total: formatRupiah(totalPrice),
      jadwal: deliveryDatetime.replace("T", " "),
      alamat: deliveryAddress,
      catatan: note || "-",
    };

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

    // 2. Buka WhatsApp seperti biasa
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
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset