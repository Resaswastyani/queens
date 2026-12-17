import { Reveal } from './Reveal';
import { Icon } from './ui';

const REASONS = [
  { icon: 'receipt', title: 'Harga transparan', text: 'Paket dan biaya tambahan tertulis jelas sebelum Anda membayar. Tidak ada biaya tersembunyi.' },
  { icon: 'search', title: 'Siap SEO sejak awal', text: 'Struktur halaman, kecepatan, dan data terstruktur disiapkan agar mudah ditemukan di Google dan Bing.' },
  { icon: 'layers', title: 'Website dan aplikasi, satu tim', text: 'Saat bisnis berkembang, website bisa disambungkan ke kasir, CRM, atau sistem internal tanpa ganti vendor.' },
  { icon: 'lifebuoy', title: 'Didampingi setelah online', text: 'Garansi perbaikan bug, panduan penggunaan, dan pilihan perawatan bulanan.' },
];

/** Penjelasan singkat tentang Queensdev sebagai jasa pembuatan website. */
export function Why() {
  return (
    <section id="tentang" className="section bg-paper">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="t-label mb-3">Kenapa memilih Queensdev</p>
          <h2 className="t-h2 text-ink">Jasa pembuatan website yang memahami kebutuhan bisnis</h2>
          <div className="t-body mt-6 space-y-4">
            <p>
              Queensdev adalah jasa pembuatan website dan aplikasi untuk UMKM, perusahaan, dan lembaga di seluruh Indonesia. Kami mengerjakan semuanya
              dari awal: menyusun isi halaman, merancang tampilan, membangun website, sampai memastikan website mudah ditemukan di Google.
            </p>
            <p>
              Setiap website dibuat custom sesuai brand, bukan template yang dipakai ratusan bisnis lain. Hasilnya cepat dibuka di HP, aman dengan SSL,
              dan bisa Anda kelola sendiri lewat panel admin. Harga jasa website kami tercantum jelas, mulai Rp 1,5 juta sudah termasuk domain dan
              hosting tahun pertama.
            </p>
            <p>
              Seluruh proses bisa dilakukan online, dari konsultasi lewat WhatsApp, presentasi desain, sampai serah terima. Jadi di mana pun bisnis Anda
              berada, kami bisa membantu.
            </p>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 lg:self-center">
          {REASONS.map((r, i) => (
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
