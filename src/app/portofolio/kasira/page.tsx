import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArticleCard } from '@/components/ArticleCard';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CtaBand } from '@/components/CtaBand';
import { Laptop, Phone } from '@/components/devices';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Nav } from '@/components/Nav';
import { Reveal } from '@/components/Reveal';
import { KasiraDesktop, KasiraMobile } from '@/components/screens';
import { Icon, PillLink, waConsult } from '@/components/ui';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { getArticle } from '@/lib/articles';
import { kasiraJsonLd } from '@/lib/seo';

const TITLE = 'Studi Kasus KASIRA: Aplikasi Kasir untuk Toko Modern';
const DESCRIPTION =
  'Studi kasus KASIRA, aplikasi kasir berbasis web buatan Queensdev: scan barcode, struk thermal, stok otomatis, riwayat transaksi, dan dashboard penjualan.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/portofolio/kasira' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/portofolio/kasira',
    type: 'article',
    locale: 'id_ID',
    images: [{ url: '/work/kasira2.webp', width: 1440, height: 900, alt: 'Dashboard aplikasi kasir KASIRA' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/work/kasira2.webp'] },
};

const FACTS = [
  ['Jenis', 'Aplikasi kasir (point of sale) berbasis web'],
  ['Perangkat', 'Laptop, tablet, dan HP'],
  ['Teknologi', 'Next.js, TypeScript, Tailwind CSS'],
  ['Peran Queensdev', 'Riset, desain UI/UX, dan pengembangan'],
] as const;

const GOALS = [
  { title: 'Kasir melayani lebih cepat', text: 'Barang ditemukan lewat scan atau pencarian, bukan dicari di daftar panjang. Antrean tidak menumpuk saat toko ramai.' },
  { title: 'Stok selalu cocok', text: 'Setiap transaksi langsung mengurangi stok, sehingga pemilik tahu barang mana yang hampir habis tanpa menghitung manual.' },
  { title: 'Laporan tanpa rekap', text: 'Pendapatan, jumlah transaksi, barang terjual, dan laba kotor tersedia kapan saja, untuk hari ini, 7 hari, atau 30 hari.' },
];

const FEATURES = [
  { icon: 'search', title: 'Cari dan scan barang', text: 'Cari berdasarkan nama, merek, warna, atau SKU. Tekan "/" untuk langsung mengetik, atau scan barcode dan QR.' },
  { icon: 'cart', title: 'Keranjang dan pembayaran', text: 'Tambah barang dengan satu klik, lalu bayar dengan tunai, QRIS, transfer, atau debit.' },
  { icon: 'receipt', title: 'Struk thermal', text: 'Struk pembayaran siap dicetak ke printer thermal setelah transaksi selesai.' },
  { icon: 'layers', title: 'Manajemen produk', text: 'Kategori, merek, edisi, varian ukuran, harga, dan stok dikelola dari satu halaman.' },
  { icon: 'chart', title: 'Dashboard penjualan', text: 'Ringkasan pendapatan harian, metode pembayaran, dan rata-rata transaksi dalam grafik yang mudah dibaca.' },
  { icon: 'shield', title: 'Akses per peran', text: 'Admin dan kasir punya akses berbeda, dan setiap aktivitas pengguna tercatat.' },
] as const;

const SHOTS = [
  { src: '/work/kasira2.webp', title: 'Dashboard', text: 'Ringkasan penjualan 30 hari dan metode pembayaran.' },
  { src: '/work/kasira1.webp', title: 'Layar kasir', text: 'Daftar barang dengan stok, SKU, harga, dan QR.' },
  { src: '/work/kasira3.webp', title: 'Kanvas kasir', text: 'Tampilan kartu untuk memilih barang dengan cepat.' },
  { src: '/work/kasira5.webp', title: 'Keranjang', text: 'Ringkasan belanja sebelum pembayaran.' },
  { src: '/work/kasira6.webp', title: 'Manajemen produk', text: 'Tambah dan ubah produk, harga, serta stok.' },
  { src: '/work/kasira8.webp', title: 'Riwayat transaksi', text: 'Semua transaksi yang bisa dicari dan ditelusuri.' },
];

const MOBILE = [
  { src: '/work/kasira-m-dashboard.webp', title: 'Dashboard' },
  { src: '/work/kasira-m-kasir.webp', title: 'Kasir' },
  { src: '/work/kasira-m-cart.webp', title: 'Keranjang' },
  { src: '/work/kasira-m-transaksi.webp', title: 'Transaksi' },
];

export default function KasiraCaseStudy() {
  const guide = getArticle('aplikasi-kasir-untuk-umkm');
  return (
    <>
      <JsonLd data={kasiraJsonLd()} />
      <Nav />
      <main>
        {/* pembuka */}
        <section className="overflow-hidden bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: 'Beranda', href: '/' }, { name: 'Portofolio', href: '/#portofolio' }, { name: 'KASIRA' }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
              <div>
                <p className="t-label mb-3">Studi kasus</p>
                <h1 className="t-h1 text-ink">
                  KASIRA: aplikasi kasir untuk <span className="hl">toko modern</span>
                </h1>
                <p className="t-lead mt-5 max-w-[560px]">
                  Kami merancang dan membangun KASIRA dari nol, dari layar kasir sampai laporan penjualan. Tujuannya sederhana: kasir melayani lebih cepat, pemilik toko memantau bisnis dari mana saja.
                </p>
                <dl className="mt-8 grid max-w-[560px] gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2">
                  {FACTS.map(([k, v]) => (
                    <div key={k} className="bg-white px-5 py-4">
                      <dt className="text-[13px] font-medium text-muted">{k}</dt>
                      <dd className="mt-1 text-[15px] font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PillLink href={waConsult('aplikasi kasir seperti KASIRA')} external>
                    Buat aplikasi seperti ini
                  </PillLink>
                  <Link href="/layanan/jasa-pembuatan-aplikasi-kasir" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-forest">
                    Jasa pembuatan aplikasi kasir
                    <Icon name="arrowUpRight" size={16} stroke={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[640px] pb-[6%] pr-[5%] lg:max-w-none">
                <Laptop>
                  <KasiraDesktop src="/work/kasira2.webp" />
                </Laptop>
                <Phone className="absolute bottom-0 right-0 w-[22%]">
                  <KasiraMobile src="/work/kasira-m-dashboard.webp" />
                </Phone>
              </div>
            </div>
          </div>
        </section>

        {/* tujuan */}
        <section className="section bg-paper">
          <div className="container-x">
            <div className="max-w-[720px]">
              <p className="t-label mb-3">Tujuan</p>
              <h2 className="t-h2 text-ink">Masalah yang ingin diselesaikan</h2>
              <p className="t-body mt-5">
                Toko yang masih mencatat penjualan secara manual biasanya menghadapi tiga masalah yang sama: antrean saat ramai, stok yang tidak cocok dengan catatan, dan laporan yang baru selesai berhari-hari kemudian.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {GOALS.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-[26px] border border-line bg-white p-7">
                    <span className="text-[13px] font-semibold text-leaf-ink">0{i + 1}</span>
                    <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.01em] text-ink">{g.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{g.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* fitur */}
        <section className="section bg-forest text-white">
          <div className="container-x">
            <div className="max-w-[720px]">
              <p className="t-label mb-3 !text-lime">Solusi</p>
              <h2 className="t-h2 text-white">Fitur yang kami bangun</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.06} className="h-full">
                  <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.04] p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-forest">
                      <Icon name={f.icon} size={20} stroke={2} />
                    </span>
                    <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em]">{f.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* galeri */}
        <section className="section bg-cream">
          <div className="container-x">
            <div className="max-w-[720px]">
              <p className="t-label mb-3">Tampilan</p>
              <h2 className="t-h2 text-ink">
                Screenshot asli dari <span className="hl">aplikasi KASIRA</span>
              </h2>
              <p className="t-body mt-5">Tipografi besar dan kontras tinggi dipilih agar layar tetap mudah dibaca di meja kasir yang sibuk.</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SHOTS.map((s, i) => (
                <Reveal key={s.src} delay={(i % 2) * 0.06}>
                  <figure>
                    <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_30px_60px_-40px_rgba(16,20,15,.5)]">
                      <Image src={s.src} alt={`KASIRA, ${s.title.toLowerCase()}`} width={1440} height={900} sizes="(max-width: 768px) 92vw, 46vw" className="h-auto w-full" />
                    </div>
                    <figcaption className="mt-3 text-[15px]">
                      <span className="font-semibold text-ink">{s.title}.</span> <span className="text-muted">{s.text}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 rounded-[32px] bg-white p-6 sm:p-10">
              <h3 className="text-[22px] font-bold tracking-[-0.015em] text-ink">Tetap nyaman di HP</h3>
              <p className="mt-2 max-w-[560px] text-[15.5px] text-muted">Pemilik toko bisa memantau penjualan dan stok langsung dari HP, tanpa perlu instal aplikasi.</p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {MOBILE.map((m) => (
                  <figure key={m.src}>
                    <div className="overflow-hidden rounded-[22px] border border-line bg-cream">
                      <Image src={m.src} alt={`KASIRA di HP, ${m.title.toLowerCase()}`} width={600} height={1298} sizes="(max-width: 640px) 45vw, 22vw" className="h-auto w-full" />
                    </div>
                    <figcaption className="mt-2 text-center text-[14px] font-medium text-ink">{m.title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {guide && (
          <section className="bg-paper py-16 sm:py-20">
            <div className="container-x grid items-center gap-8 lg:grid-cols-[1fr_420px]">
              <div>
                <p className="t-label mb-3">Bacaan terkait</p>
                <h2 className="t-h2 text-ink">Sedang menimbang aplikasi kasir untuk toko Anda?</h2>
                <p className="t-body mt-4 max-w-[560px]">Kami merangkum fitur wajib, perbandingan aplikasi langganan dan custom, serta kapan aplikasi sendiri masuk akal.</p>
              </div>
              <ArticleCard a={guide} />
            </div>
          </section>
        )}

        <CtaBand topic="aplikasi kasir seperti KASIRA" title="Mau aplikasi kasir dengan merek toko Anda sendiri?" />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
