import type { Lang } from '@/lib/i18n';
import { Reveal } from './Reveal';
import { Icon } from './ui';

const REASONS_EN = [
  { icon: 'receipt', title: 'Transparent pricing', text: 'Plans and extra costs are written down clearly before you pay. No hidden fees.' },
  { icon: 'search', title: 'SEO-ready from day one', text: 'Page structure, speed, and structured data are set up so you are easy to find on Google and Bing.' },
  { icon: 'layers', title: 'Websites and apps, one team', text: 'As the business grows, the website can connect to a point of sale, CRM, or internal system without changing vendors.' },
  { icon: 'lifebuoy', title: 'Support after launch', text: 'Bug-fix warranty, a user guide, and optional monthly maintenance.' },
];

const REASONS_ID = [
  { icon: 'receipt', title: 'Harga transparan', text: 'Paket dan biaya tambahan tertulis jelas sebelum Anda membayar. Tidak ada biaya tersembunyi.' },
  { icon: 'search', title: 'Siap SEO sejak awal', text: 'Struktur halaman, kecepatan, dan data terstruktur disiapkan agar mudah ditemukan di Google dan Bing.' },
  { icon: 'layers', title: 'Website dan aplikasi, satu tim', text: 'Saat bisnis berkembang, website bisa disambungkan ke kasir, CRM, atau sistem internal tanpa ganti vendor.' },
  { icon: 'lifebuoy', title: 'Didampingi setelah online', text: 'Garansi perbaikan bug, panduan penggunaan, dan pilihan perawatan bulanan.' },
];

/** Penjelasan singkat tentang Queensdev sebagai jasa pembuatan website. */
const COPY = {
  id: {
    label: 'Kenapa memilih Queensdev',
    h2: 'Jasa pembuatan website yang memahami kebutuhan bisnis',
    p: [
      'Queensdev adalah jasa pembuatan website dan aplikasi untuk UMKM, perusahaan, dan lembaga di seluruh Indonesia. Kami mengerjakan semuanya dari awal: menyusun isi halaman, merancang tampilan, membangun website, sampai memastikan website mudah ditemukan di Google.',
      'Setiap website dibuat custom sesuai brand, bukan template yang dipakai ratusan bisnis lain. Hasilnya cepat dibuka di HP, aman dengan SSL, dan bisa Anda kelola sendiri lewat panel admin. Harga jasa website kami tercantum jelas, mulai Rp 1,5 juta sudah termasuk domain dan hosting tahun pertama.',
      'Seluruh proses bisa dilakukan online, dari konsultasi lewat WhatsApp, presentasi desain, sampai serah terima. Jadi di mana pun bisnis Anda berada, kami bisa membantu.',
    ],
    reasons: REASONS_ID,
  },
  en: {
    label: 'Why Queensdev',
    h2: 'A web development studio that understands business',
    p: [
      'Queensdev builds websites and apps for small businesses, companies, and institutions across Indonesia and abroad. We handle everything from the start: structuring the content, designing the look, building the website, and making sure it is easy to find on Google.',
      'Every website is custom-made for your brand, not a template shared with hundreds of other businesses. It loads quickly on phones, is secured with SSL, and you can manage it yourself through an admin panel. Our prices are clearly listed, starting at Rp 1.5 million including the domain and first-year hosting.',
      'The whole process can happen online, from a WhatsApp consultation and design presentations to handover. So wherever your business is, we can help.',
    ],
    reasons: REASONS_EN,
  },
};

export function Why({ lang = 'id' }: { lang?: Lang }) {
  const c = COPY[lang];
  return (
    <section id="tentang" className="section bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="t-label mb-3">{c.label}</p>
          <h2 className="t-h2 text-ink">{c.h2}</h2>
          <div className="t-body mt-6 space-y-4">
            {c.p.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 lg:self-center">
          {c.reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.05} className="rounded-2xl border border-line bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest text-lime">
                <Icon name={r.icon} size={20} />
              </span>
              <h3 className="t-h3 mt-4 text-ink">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
