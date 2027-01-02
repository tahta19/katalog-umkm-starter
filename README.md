# 🍱 Katalog UMKM Starter — Dapur Rasa Catering

A catalog website and automated ordering system for a catering business, integrated directly with **Google Sheets** (as a database and monitoring dashboard) and **WhatsApp** for customer order confirmations.

🔗 **Live Demo:** [katalog-umkm-starter.vercel.app](https://katalog-umkm-starter.vercel.app)

---

## ✨ Key Features

- **Interactive Menu Catalog:** Displays catering packages complete with prices, units, minimum order limits, and category filters.
- **Order Form Modal (`OrderModal.jsx`):**
  - Quantity stepper that enforces the minimum order requirement for each package.
  - Automatic estimated total price calculation.
  - Form input validation (customer name, delivery date & time, full address, and optional notes).
  - In-modal success confirmation before automatically redirecting to WhatsApp.
  - Automatic state reset so users can place multiple consecutive orders without refreshing the page.
- **Google Sheets Integration (Serverless Backend):** Every order is automatically sent to the `Data_Masuk` tab via Google Apps Script (`Kode.gs`) with an initial `Pending` status and an automatic color-coded dropdown.
- **WhatsApp Integration:** After saving the order to Google Sheets, the system automatically opens WhatsApp with a cleanly formatted order message.
- **Monitoring Dashboard & Settings:** Includes a `Dashboard` tab (automatic summary of order counts per status and total revenue) and a `Pengaturan` tab (status reference list).

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **Backend / API:** Google Apps Script (Web App `/exec`)
- **Database & Reporting:** Google Sheets
- **Deployment:** Vercel

---

## 📂 Google Sheets Structure

Create a Google Spreadsheet with the following 3 main tabs:

1. **`Data_Masuk`** (Headers in row 1, columns `A1:I1`):
   `Timestamp` | `Nama Pemesan` | `Paket` | `Qty` | `Total` | `Jadwal Antar` | `Alamat` | `Catatan` | `Status`
2. **`Dashboard`**:
   Contains automatic summaries of order counts (`Total`, `Pending`, `Diproses`, `Approved`, `Selesai`, `Dibatalkan`) as well as `Total Omzet` and `Omzet Selesai` calculations using `COUNTIF`, `COUNTA`, and `ARRAYFORMULA`.
3. **`Pengaturan`**:
   Stores the reference list of statuses (`Pending`, `Diproses`, `Approved`, `Selesai`, `Dibatalkan`) to keep the `Status` column dropdown in sync.

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/tahta19/katalog-umkm-starter.git](https://github.com/tahta19/katalog-umkm-starter.git)
   cd katalog-umkm-starter
Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
Build for production:

Bash
npm run build
⚙️ Google Apps Script Configuration
Open your Google Spreadsheet and navigate to Extensions → Apps Script.

Paste the Kode.gs script that handles doGet() and doPost(e) to append incoming orders to the Data_Masuk tab (starting from row 2 to avoid overwriting headers) and copy the dropdown data validation from cell I2.

Click Deploy → New deployment → Web app:

Execute as: Me (owner account)

Who has access: Anyone

Copy the generated Web App URL (/exec) and paste it into the GAS_WEBAPP_URL variable inside src/components/OrderModal.jsx.

Whenever you update Kode.gs, make sure to redeploy via Deploy → Manage deployments → Edit → Version: New version → Deploy.

👤 Author
Tahta Karisma

GitHub: @tahta19


Once you save it to `README.md`, just push the update:
```bash
git add README.md
git commit -m "docs: update README.md to English"
git push
