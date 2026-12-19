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
import { getArticleIn } from '@/lib/articles';
import { href, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { kasiraJsonLd } from '@/lib/seo';

const COPY = {
  id: {
    title: 'Studi Kasus KASIRA: Aplikasi Kasir untuk Toko Modern',
    description:
      'Studi kasus KASIRA, aplikasi kasir berbasis web buatan Queensdev: scan barcode, struk thermal, stok otomatis, riwayat transaksi, dan dashboard penjualan.',
    ogAlt: 'Dashboard aplikasi kasir KASIRA',
    home: 'Beranda',
    portfolio: 'Portofolio',
    label: 'Studi kasus',
    h1a: 'KASIRA: aplikasi kasir untuk',
    h1b: 'toko modern',
    lead: 'Kami merancang dan membangun KASIRA dari nol, dari layar kasir sampai laporan penjualan. Tujuannya sederhana: kasir melayani lebih cepat, pemilik toko memantau bisnis dari mana saja.',
    topic: 'aplikasi kasir seperti KASIRA',
    cta: 'Buat aplikasi seperti ini',
    service: 'Jasa pembuatan aplikasi kasir',
    goal: 'Tujuan',
    goalH: 'Masalah yang ingin diselesaikan',
    goalP: 'Toko yang masih mencatat penjualan secara manual biasanya menghadapi tiga masalah yang sama: antrean saat ramai, stok yang tidak cocok dengan catatan, dan laporan yang baru selesai berhari-hari kemudian.',
    solution: 'Solusi',
    solutionH: 'Fitur yang kami bangun',
    screens: 'Tampilan',
    screensA: 'Screenshot asli dari',
    screensB: 'aplikasi KASIRA',
    screensP: 'Tipografi besar dan kontras tinggi dipilih agar layar tetap mudah dibaca di meja kasir yang sibuk.',
    mobileH: 'Tetap nyaman di HP',
    mobileP: 'Pemilik toko bisa memantau penjualan dan stok langsung dari HP, tanpa perlu instal aplikasi.',
    mobileAlt: (t: string) => `KASIRA di HP, ${t.toLowerCase()}`,
    read: 'Bacaan terkait',
    readH: 'Sedang menimbang aplikasi kasir untuk toko Anda?',
    readP: 'Kami merangkum fitur wajib, perbandingan aplikasi langganan dan custom, serta kapan aplikasi sendiri masuk akal.',
    band: 'Mau aplikasi kasir dengan merek toko Anda sendiri?',
    FACTS: [
      ['Jenis', 'Aplikasi kasir (point of sale) berbasis web'],
      ['Perangkat', 'Laptop, tablet, dan HP'],
      ['Teknologi', 'Next.js, TypeScript, Tailwind CSS'],
      ['Peran Queensdev', 'Riset, desain UI/UX, dan pengembangan'],
    ],
    GOALS: [
      { title: 'Kasir melayani lebih cepat', text: 'Barang ditemukan lewat scan atau pencarian, bukan dicari di daftar panjang. Antrean tidak menumpuk saat toko ramai.' },
      { title: 'Stok selalu cocok', text: 'Setiap transaksi langsung mengurangi stok, sehingga pemilik tahu barang mana yang hampir habis tanpa menghitung manual.' },
      { title: 'Laporan tanpa rekap', text: 'Pendapatan, jumlah transaksi, barang terjual, dan laba kotor tersedia kapan saja, untuk hari ini, 7 hari, atau 30 hari.' },
    ],
    FEATURES: [
      { icon: 'search', title: 'Cari dan scan barang', text: 'Cari berdasarkan nama, merek, warna, atau SKU. Tekan "/" untuk langsung mengetik, atau scan barcode dan QR.' },
      { icon: 'cart', title: 'Keranjang dan pembayaran', text: 'Tambah barang dengan satu klik, lalu bayar dengan tunai, QRIS, transfer, atau debit.' },
      { icon: 'receipt', title: 'Struk thermal', text: 'Struk pembayaran siap dicetak ke printer thermal setelah transaksi selesai.' },
      { icon: 'layers', title: 'Manajemen produk', text: 'Kategori, merek, edisi, varian ukuran, harga, dan stok dikelola dari satu halaman.' },
      { icon: 'chart', title: 'Dashboard penjualan', text: 'Ringkasan pendapatan harian, metode pembayaran, dan rata-rata transaksi dalam grafik yang mudah dibaca.' },
      { icon: 'shield', title: 'Akses per peran', text: 'Admin dan kasir punya akses berbeda, dan setiap aktivitas pengguna tercatat.' },
    ],
    SHOTS: [
      { src: '/work/kasira2.webp', title: 'Dashboard', text: 'Ringkasan penjualan 30 hari dan metode pembayaran.' },
      { src: '/work/kasira1.webp', title: 'Layar kasir', text: 'Daftar barang dengan stok, SKU, harga, dan QR.' },
      { src: '/work/kasira3.webp', title: 'Kanvas kasir', text: 'Tampilan kartu untuk memilih barang dengan cepat.' },
      { src: '/work/kasira5.webp', title: 'Keranjang', text: 'Ringkasan belanja sebelum pembayaran.' },
      { src: '/work/kasira6.webp', title: 'Manajemen produk', text: 'Tambah dan ubah produk, harga, serta stok.' },
      { src: '/work/kasira8.webp', title: 'Riwayat transaksi', text: 'Semua transaksi yang bisa dicari dan ditelusuri.' },
    ],
    MOBILE: [
      { src: '/work/kasira-m-dashboard.webp', title: 'Dashboard' },
      { src: '/work/kasira-m-kasir.webp', title: 'Kasir' },
      { src: '/work/kasira-m-cart.webp', title: 'Keranjang' },
      { src: '/work/kasira-m-transaksi.webp', title: 'Transaksi' },
    ],
  },
  en: {
    title: 'KASIRA Case Study: A Point-of-Sale App for Modern Shops',
    description:
      'A case study of KASIRA, a web-based point-of-sale app built by Queensdev: barcode scanning, thermal receipts, automatic stock, transaction history, and a sales dashboard.',
    ogAlt: 'KASIRA point-of-sale dashboard',
    home: 'Home',
    portfolio: 'Portfolio',
    label: 'Case study',
    h1a: 'KASIRA: a point-of-sale app for',
    h1b: 'modern shops',
    lead: 'We designed and built KASIRA from scratch, from the cashier screen to the sales reports. The goal was simple: cashiers serve customers faster, and owners can follow the business from anywhere.',
    topic: 'a point-of-sale app like KASIRA',
    cta: 'Build an app like this',
    service: 'Point-of-sale app development',
    goal: 'Goals',
    goalH: 'The problems we set out to solve',
    goalP: 'Shops that still record sales by hand usually face the same three problems: queues at busy times, stock that does not match the records, and reports that take days to finish.',
    solution: 'Solution',
    solutionH: 'The features we built',
    screens: 'Screens',
    screensA: 'Real screenshots from',
    screensB: 'the KASIRA app',
    screensP: 'Large type and high contrast keep the screen easy to read at a busy checkout counter.',
    mobileH: 'Comfortable on phones too',
    mobileP: 'Owners can check sales and stock right from their phone, with nothing to install.',
    mobileAlt: (t: string) => `KASIRA on a phone, ${t.toLowerCase()}`,
    read: 'Related reading',
    readH: 'Considering a point-of-sale app for your shop?',
    readP: 'We summarised the must-have features, how subscription and custom apps compare, and when your own app makes sense.',
    band: 'Want a point-of-sale app with your own shop brand?',
    FACTS: [
      ['Type', 'Web-based point-of-sale app'],
      ['Devices', 'Laptop, tablet, and phone'],
      ['Technology', 'Next.js, TypeScript, Tailwind CSS'],
      ['Queensdev role', 'Research, UI/UX design, and development'],
    ],
    GOALS: [
      { title: 'Faster checkout', text: 'Items are found by scanning or searching, not by scrolling a long list. Queues do not build up when the shop is busy.' },
      { title: 'Stock that always matches', text: 'Every sale updates stock right away, so the owner knows which items are running low without counting by hand.' },
      { title: 'Reports without manual work', text: 'Revenue, transaction count, items sold, and gross profit are available any time, for today, 7 days, or 30 days.' },
    ],
    FEATURES: [
      { icon: 'search', title: 'Search and scan items', text: 'Search by name, brand, colour, or SKU. Press "/" to start typing, or scan a barcode or QR code.' },
      { icon: 'cart', title: 'Cart and payment', text: 'Add items with one click, then pay by cash, QRIS, bank transfer, or debit card.' },
      { icon: 'receipt', title: 'Thermal receipts', text: 'The payment receipt is ready to print on a thermal printer as soon as the sale is complete.' },
      { icon: 'layers', title: 'Product management', text: 'Categories, brands, editions, size variants, prices, and stock are managed from one page.' },
      { icon: 'chart', title: 'Sales dashboard', text: 'Daily revenue, payment methods, and average transaction value in easy-to-read charts.' },
      { icon: 'shield', title: 'Role-based access', text: 'Admins and cashiers have different access, and every user action is logged.' },
    ],
    SHOTS: [
      { src: '/work/kasira2.webp', title: 'Dashboard', text: '30-day sales summary and payment methods.' },
      { src: '/work/kasira1.webp', title: 'Cashier screen', text: 'Item list with stock, SKU, price, and QR.' },
      { src: '/work/kasira3.webp', title: 'Cashier canvas', text: 'A card view for picking items quickly.' },
      { src: '/work/kasira5.webp', title: 'Cart', text: 'Order summary before payment.' },
      { src: '/work/kasira6.webp', title: 'Product management', text: 'Add and edit products, prices, and stock.' },
      { src: '/work/kasira8.webp', title: 'Transaction history', text: 'Every transaction, searchable and traceable.' },
    ],
    MOBILE: [
      { src: '/work/kasira-m-dashboard.webp', title: 'Dashboard' },
      { src: '/work/kasira-m-kasir.webp', title: 'Cashier' },
      { src: '/work/kasira-m-cart.webp', title: 'Cart' },
      { src: '/work/kasira-m-transaksi.webp', title: 'Transactions' },
    ],
  },
};

/** Metadata studi kasus KASIRA dalam bahasa yang diminta. */
export function kasiraMeta(lang: Lang): Metadata {
  const c = COPY[lang];
  return {
    ...pageMeta({
      lang,
      path: '/portofolio/kasira',
      title: c.title,
      description: c.description,
      openGraph: { type: 'article', images: [{ url: '/work/kasira2.webp', width: 1440, height: 900, alt: c.ogAlt }] },
    }),
    twitter: { card: 'summary_large_image', title: c.title, description: c.description, images: ['/work/kasira2.webp'] },
  };
}

export function KasiraView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const { FACTS, GOALS, FEATURES, SHOTS, MOBILE } = c;
  const guide = getArticleIn(lang, 'aplikasi-kasir-untuk-umkm');
  return (
    <>
      <JsonLd data={kasiraJsonLd(lang)} />
      <Nav />
      <main>
        {/* pembuka */}
        <section className="overflow-hidden bg-cream pb-16 pt-[100px] sm:pb-20 sm:pt-[116px]">
          <div className="container-x">
            <Breadcrumb items={[{ name: c.home, href: href(lang, '/') }, { name: c.portfolio, href: href(lang, '/portofolio') }, { name: 'KASIRA' }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
              <div>
                <p className="t-label mb-3">{c.label}</p>
                <h1 className="t-h1 text-ink">
                  {c.h1a} <span className="hl">{c.h1b}</span>
                </h1>
                <p className="t-lead mt-5 max-w-[560px]">
                  {c.lead}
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
                  <PillLink href={waConsult(c.topic, lang)} external>
                    {c.cta}
                  </PillLink>
                  <Link href={href(lang, '/layanan/jasa-pembuatan-aplikasi-kasir')} className="group inline-flex items-center gap-2 text-[15px] font-semibold text-forest">
                    {c.service}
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
              <p className="t-label mb-3">{c.goal}</p>
              <h2 className="t-h2 text-ink">{c.goalH}</h2>
              <p className="t-body mt-5">{c.goalP}</p>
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
              <p className="t-label mb-3 !text-lime">{c.solution}</p>
              <h2 className="t-h2 text-white">{c.solutionH}</h2>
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
              <p className="t-label mb-3">{c.screens}</p>
              <h2 className="t-h2 text-ink">
                {c.screensA} <span className="hl">{c.screensB}</span>
              </h2>
              <p className="t-body mt-5">{c.screensP}</p>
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
              <h3 className="text-[22px] font-bold tracking-[-0.015em] text-ink">{c.mobileH}</h3>
              <p className="mt-2 max-w-[560px] text-[15.5px] text-muted">{c.mobileP}</p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {MOBILE.map((m) => (
                  <figure key={m.src}>
                    <div className="overflow-hidden rounded-[22px] border border-line bg-cream">
                      <Image src={m.src} alt={c.mobileAlt(m.title)} width={600} height={1298} sizes="(max-width: 640px) 45vw, 22vw" className="h-auto w-full" />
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
                <p className="t-label mb-3">{c.read}</p>
                <h2 className="t-h2 text-ink">{c.readH}</h2>
                <p className="t-body mt-4 max-w-[560px]">{c.readP}</p>
              </div>
              <ArticleCard a={guide} lang={lang} />
            </div>
          </section>
        )}

        <CtaBand topic={c.topic} title={c.band} lang={lang} />
      </main>
      <Footer lang={lang} />
      <WhatsAppFloat />
    </>
  );
}
