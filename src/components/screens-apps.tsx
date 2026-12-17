import { AppHeader, AppShell, Avatar, Bar, Ico, Photo, Pill, SearchPill, Spark, StatusBar, type PhotoName } from './screen-kit';

/*
 * Contoh tampilan aplikasi bisnis. Nama perusahaan, orang, dan angka di sini
 * hanya ilustrasi desain.
 */

/* ======================================================================
   Dashboard bisnis
   ====================================================================== */
/*
 * Pendapatan harian 30 hari terakhir (8 Nov – 7 Des 2026), dalam juta rupiah.
 * Totalnya Rp 248,6 jt, sama dengan kartu Pendapatan, dan 248,6 jt / 1.284 pesanan
 * = Rp 193,6 rb per keranjang. Lonjakan 11 Nov adalah promo 11.11, akhir pekan
 * dan tanggal gajian sedikit lebih tinggi. Angka sengaja dibuat saling cocok
 * supaya tampilan terasa seperti aplikasi yang sedang dipakai.
 */
const DAILY = [8.5, 6.4, 7.1, 17.6, 8.3, 6.9, 8.5, 9.0, 5.8, 6.2, 5.4, 6.7, 7.3, 8.6, 7.9, 5.9, 6.6, 8.8, 8.1, 7.6, 10.1, 9.2, 7.4, 7.3, 7.0, 7.6, 8.1, 11.8, 10.5, 12.4];
const DAILY_MAX = 20;
const DAILY_AVG = 248.6 / 30;
const PROMO = 3; // Rab, 11 Nov
const HOVER = 27; // Sab, 5 Des
const TICKS: Record<number, string> = { 0: '8 Nov', 7: '15 Nov', 14: '22 Nov', 21: '29 Nov', 29: '7 Des' };
const pct = (v: number) => `${(v / DAILY_MAX) * 100}%`;

export function DashboardDesktop() {
  const top: [PhotoName, string, string, string, string?][] = [
    ['sofa', 'Sofa Velvet Hijau', '18 terjual', 'Rp 82,6 jt', 'sisa 3'],
    ['lamp', 'Lampu Gantung Nordik', '97 terjual', 'Rp 37,7 jt'],
    ['chair', 'Kursi Scandi Hitam', '64 terjual', 'Rp 29,4 jt'],
    ['pillow', 'Bantal Bulu Angsa', '148 terjual', 'Rp 28,0 jt'],
  ];
  const channels = [
    ['Website', 46, '#12301f'],
    ['Shopee', 27, '#ee4d2d'],
    ['Tokopedia', 15, '#42b549'],
    ['Toko offline', 12, '#ffd000'],
  ] as const;
  const orders = [
    ['INV/2612/0421', '10:46', 'Maya Lestari', 'maya', 'BCA Virtual Account', ['Menunggu bayar', 'grey'], 'Rp 1.257.000'],
    ['INV/2612/0420', '10:31', 'Dimas Pratama', 'dimas', 'GoPay', ['Dibayar', 'green'], 'Rp 512.000'],
    ['INV/2612/0418', '09:58', 'Rina Wulandari', 'rina', 'QRIS', ['Dikemas', 'yellow'], 'Rp 4.979.000'],
    ['INV/2612/0417', 'Kemarin, 16:20', 'Budi Hartono', 'budi', 'Transfer BCA', ['Dikirim', 'blue'], 'Rp 848.000'],
  ] as const;
  const cols = 'grid grid-cols-[1.15fr_0.8fr_1.5fr_1.25fr_1.05fr_0.9fr] items-center';

  return (
    <AppShell
      url="app.teduhliving.com/dashboard"
      brand="Teduh Admin"
      letter="T"
      accent="#ffd000"
      active={0}
      user="andi"
      userName="Andi Saputra"
      userRole="Pemilik"
      nav={[
        ['Ringkasan', 'home'],
        ['Pesanan', 'cart', '12'],
        ['Produk', 'box'],
        ['Pelanggan', 'users'],
        ['Pengiriman', 'truck', '5'],
        ['Laporan', 'file'],
        ['Pengaturan', 'gear'],
      ]}
    >
      <AppHeader
        kicker={
          <span className="flex items-center gap-[0.4cqw]">
            <span className="h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#22a447]" />
            Senin, 7 Desember 2026 · diperbarui 2 menit lalu
          </span>
        }
        title="Ringkasan bisnis"
      >
        <SearchPill text="Cari pesanan, produk, pelanggan" />
        <span className="flex h-[2.3cqw] items-center gap-[0.5cqw] rounded-full bg-white px-[0.9cqw] text-[0.75cqw] font-medium">
          <Ico name="cal" className="h-[0.95cqw] w-[0.95cqw] text-black/45" />8 Nov – 7 Des 2026
        </span>
        <span className="relative grid h-[2.3cqw] w-[2.3cqw] place-items-center rounded-full bg-white">
          <Ico name="bell" className="h-[1cqw] w-[1cqw]" />
          <span className="absolute right-[0.55cqw] top-[0.5cqw] h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#e5484d] ring-[0.15cqw] ring-white" />
        </span>
        <span className="flex h-[2.3cqw] items-center gap-[0.4cqw] rounded-full bg-[#12301f] px-[1cqw] text-[0.75cqw] font-semibold text-white">
          <Ico name="down" className="h-[0.9cqw] w-[0.9cqw]" />
          Unduh laporan
        </span>
      </AppHeader>

      <div className="grid shrink-0 grid-cols-4 gap-[0.9cqw]">
        {(
          [
            ['Pendapatan', 'Rp 248,6 jt', '+16,2%', true, [7.2, 7.6, 7.4, 8.1, 7.9, 8.6, 8.3]],
            ['Pesanan', '1.284', '+8,4%', true, [38, 41, 39, 44, 42, 45, 47]],
            ['Rata-rata keranjang', 'Rp 193,6 rb', '+7,2%', true, [176, 181, 179, 184, 188, 186, 194]],
            ['Tingkat konversi', '2,38%', '−0,3 poin', false, [2.7, 2.6, 2.65, 2.5, 2.55, 2.42, 2.38]],
          ] as const
        ).map(([l, v, d, up, s], i) => {
          const dark = i === 0;
          return (
            <div key={l} className={`rounded-[1cqw] p-[1cqw] ${dark ? 'bg-[#12301f] text-white' : 'bg-white'}`}>
              <p className={`text-[0.72cqw] ${dark ? 'text-white/60' : 'text-black/45'}`}>{l}</p>
              <div className="mt-[0.3cqw] flex items-end justify-between gap-[0.6cqw]">
                <p className="text-[1.45cqw] font-extrabold tracking-[-0.03em]">{v}</p>
                <Spark data={[...s]} color={dark ? '#ffd000' : up ? '#7cb518' : '#e5484d'} className="h-[1.6cqw] w-[4.4cqw]" />
              </div>
              <p className={`mt-[0.35cqw] flex items-center gap-[0.35cqw] text-[0.62cqw] ${dark ? 'text-white/55' : 'text-black/40'}`}>
                <b
                  className={`rounded-full px-[0.4cqw] py-[0.05cqw] ${
                    dark ? 'bg-white/10 text-[#ffd000]' : up ? 'bg-[#eaf6d3] text-[#3f6b08]' : 'bg-[#fde3dc] text-[#b13a17]'
                  }`}
                >
                  {up ? '▲' : '▼'} {d}
                </b>
                vs 30 hari sebelumnya
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.65fr_1fr] gap-[0.9cqw]">
        {/* Grafik pendapatan harian */}
        <div className="flex min-h-0 flex-col rounded-[1cqw] bg-white p-[1.1cqw]">
          <div className="flex items-start justify-between gap-[1cqw]">
            <div className="leading-tight">
              <p className="text-[0.8cqw] font-bold">Pendapatan harian</p>
              <p className="mt-[0.15cqw] text-[0.62cqw] text-black/45">Semua kanal · 8 Nov – 7 Des 2026</p>
            </div>
            <span className="flex rounded-full bg-[#f4f6f1] p-[0.2cqw] text-[0.62cqw] font-semibold">
              {['Harian', 'Mingguan', 'Bulanan'].map((t, i) => (
                <span key={t} className={`rounded-full px-[0.7cqw] py-[0.22cqw] ${i === 0 ? 'bg-white shadow-[0_1px_2px_rgba(0,0,0,.08)]' : 'text-black/45'}`}>
                  {t}
                </span>
              ))}
            </span>
          </div>

          <div className="mt-[1cqw] flex min-h-0 flex-1 flex-col pl-[2.3cqw]">
            <div className="relative min-h-0 flex-1">
              {[0, 5, 10, 15, 20].map((v) => (
                <div key={v} className="absolute inset-x-0 border-t border-black/[0.06]" style={{ bottom: pct(v) }}>
                  <span className="absolute -left-[2.3cqw] w-[1.8cqw] -translate-y-1/2 text-right text-[0.56cqw] leading-none text-black/35">
                    {v === 0 ? '0' : `${v} jt`}
                  </span>
                </div>
              ))}

              <div className="absolute inset-0 flex items-end gap-[0.22cqw]">
                {DAILY.map((v, i) => (
                  <div key={i} className={`relative flex h-full flex-1 items-end rounded-t-[0.3cqw] ${i === HOVER ? 'bg-[#12301f]/[0.05]' : ''}`}>
                    <span
                      className={`block w-full rounded-t-[0.25cqw] ${i === HOVER ? 'bg-[#12301f]' : i === PROMO ? 'bg-[#7cb518]' : 'bg-[#cfe3a4]'}`}
                      style={{ height: pct(v) }}
                    />
                    {i === PROMO && (
                      <span
                        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#eaf6d3] px-[0.4cqw] py-[0.05cqw] text-[0.52cqw] font-bold text-[#3f6b08]"
                        style={{ bottom: `calc(${pct(v)} + 0.35cqw)` }}
                      >
                        Promo 11.11
                      </span>
                    )}
                    {i === HOVER && (
                      <span
                        className="absolute left-1/2 w-[9.4cqw] -translate-x-[82%] rounded-[0.5cqw] bg-[#12301f] px-[0.7cqw] py-[0.5cqw] text-[0.58cqw] leading-[1.55] text-white shadow-[0_0.6cqw_1.4cqw_-0.4cqw_rgba(0,0,0,.45)]"
                        style={{ bottom: `calc(${pct(v)} + 0.6cqw)` }}
                      >
                        <span className="block font-bold">Sabtu, 5 Des 2026</span>
                        <span className="flex justify-between text-white/65">
                          Pendapatan <b className="text-white">Rp 11,8 jt</b>
                        </span>
                        <span className="flex justify-between text-white/65">
                          Pesanan <b className="text-white">61</b>
                        </span>
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="absolute inset-x-0 border-t border-dashed border-[#5f8f12]" style={{ bottom: pct(DAILY_AVG) }}>
                <span className="absolute left-[0.2cqw] -translate-y-[115%] rounded-[0.3cqw] bg-white/90 px-[0.35cqw] text-[0.52cqw] font-semibold text-[#3f6b08]">
                  Rata-rata Rp 8,29 jt/hari
                </span>
              </div>
            </div>

            <div className="mt-[0.5cqw] flex h-[0.8cqw] gap-[0.22cqw] text-[0.56cqw] leading-none text-black/35">
              {DAILY.map((_, i) => (
                <span key={i} className="relative flex-1">
                  {TICKS[i] && (
                    <span className={`absolute whitespace-nowrap ${i === 0 ? 'left-0' : i === DAILY.length - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                      {TICKS[i]}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Produk terlaris dan kanal penjualan */}
        <div className="flex min-h-0 flex-col rounded-[1cqw] bg-white p-[1.1cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[0.8cqw] font-bold">Produk terlaris</span>
            <span className="text-[0.62cqw] font-semibold text-[#4d7a0c]">Lihat semua</span>
          </div>
          <div className="mt-[0.4cqw] flex min-h-0 flex-1 flex-col justify-around divide-y divide-black/[0.04]">
            {top.map(([ph, n, q, r, warn], i) => (
              <div key={n} className="flex flex-1 items-center gap-[0.6cqw]">
                <span className="w-[0.7cqw] text-[0.62cqw] font-semibold text-black/30">{i + 1}</span>
                <span className="relative h-[2.6cqw] w-[2.6cqw] shrink-0 overflow-hidden rounded-[0.5cqw] bg-[#f3f1ec]">
                  <Photo name={ph} sizes="60px" w={200} />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[0.74cqw] font-semibold">{n}</span>
                  <span className="block text-[0.6cqw] text-black/45">
                    {q}
                    {warn && <b className="text-[#c2410c]"> · {warn}</b>}
                  </span>
                </span>
                <span className="text-[0.72cqw] font-bold">{r}</span>
              </div>
            ))}
          </div>

          <div className="mt-[0.4cqw] border-t border-black/5 pt-[0.8cqw]">
            <div className="flex items-center justify-between">
              <span className="text-[0.8cqw] font-bold">Kanal penjualan</span>
              <span className="text-[0.6cqw] text-black/40">30 hari</span>
            </div>
            <div className="mt-[0.6cqw] flex h-[0.7cqw] gap-[0.15cqw] overflow-hidden rounded-full">
              {channels.map(([n, p, c]) => (
                <span key={n} style={{ width: `${p}%`, background: c }} />
              ))}
            </div>
            <div className="mt-[0.65cqw] grid grid-cols-2 gap-x-[1.2cqw] gap-y-[0.4cqw] text-[0.62cqw]">
              {channels.map(([n, p, c]) => (
                <span key={n} className="flex items-center gap-[0.4cqw]">
                  <span className="h-[0.55cqw] w-[0.55cqw] rounded-full" style={{ background: c }} />
                  <span className="text-black/55">{n}</span>
                  <b className="ml-auto">{p}%</b>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pesanan terbaru */}
      <div className="shrink-0 rounded-[1cqw] bg-white px-[1.1cqw] py-[0.8cqw]">
        <div className="flex items-center justify-between pb-[0.5cqw]">
          <span className="text-[0.8cqw] font-bold">Pesanan terbaru</span>
          <span className="text-[0.62cqw] font-semibold text-[#4d7a0c]">Lihat semua pesanan</span>
        </div>
        <div className={`${cols} border-b border-black/5 pb-[0.45cqw] text-[0.62cqw] font-semibold text-black/40`}>
          <span>No. pesanan</span>
          <span>Waktu</span>
          <span>Pelanggan</span>
          <span>Pembayaran</span>
          <span>Status</span>
          <span className="text-right">Total</span>
        </div>
        <div className="divide-y divide-black/[0.04]">
          {orders.map(([no, time, n, av, pay, [st, tone], tot]) => (
            <div key={no} className={`${cols} py-[0.4cqw] text-[0.7cqw]`}>
              <span className="font-semibold">{no}</span>
              <span className="text-black/45">{time}</span>
              <span className="flex items-center gap-[0.5cqw]">
                <Avatar name={av} size={1.5} />
                {n}
              </span>
              <span className="text-black/55">{pay}</span>
              <span>
                <Pill tone={tone}>{st}</Pill>
              </span>
              <span className="text-right font-bold">{tot}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export function DashboardMobile() {
  // Sel 1 Des sampai Sen 7 Des, sama dengan grafik harian versi desktop.
  const bars = [50, 48, 52, 56, 81, 72, 86];
  return (
    <div className="flex h-full flex-col bg-[#f4f6f1] text-[#14231b]">
      <StatusBar />
      <div className="flex items-center gap-[3cqw] px-[6cqw] py-[2cqw]">
        <Avatar name="andi" size={10} />
        <div className="flex-1 leading-tight">
          <p className="text-[3cqw] text-black/50">Selamat pagi,</p>
          <p className="text-[4.4cqw] font-bold">Andi Saputra</p>
        </div>
        <span className="grid h-[9cqw] w-[9cqw] place-items-center rounded-full bg-white">
          <Ico name="bell" className="h-[4.4cqw] w-[4.4cqw]" />
        </span>
      </div>
      <div className="mx-[5cqw] rounded-[6cqw] bg-[#12301f] p-[5cqw] text-white">
        <p className="text-[3cqw] text-white/60">Omzet hari ini</p>
        <p className="mt-[1cqw] text-[9cqw] font-extrabold leading-none tracking-[-0.04em]">Rp 12,4 jt</p>
        <p className="mt-[1.6cqw] text-[3cqw] text-white/60">
          <b className="text-[#ffd000]">+18%</b> dari kemarin · 64 pesanan
        </p>
        <div className="mt-[4cqw] flex h-[16cqw] items-end gap-[2cqw]">
          {bars.map((b, i) => (
            <span key={i} className="flex-1 rounded-[1.2cqw]" style={{ height: `${b}%`, background: i === bars.length - 1 ? '#ffd000' : 'rgba(255,255,255,.16)' }} />
          ))}
        </div>
        <div className="mt-[1.4cqw] flex justify-between text-[2.4cqw] text-white/45">
          {['Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min', 'Sen'].map((d) => (
            <span key={d} className="flex-1 text-center">
              {d}
            </span>
          ))}
        </div>
      </div>
      <p className="mx-[6cqw] mt-[5cqw] text-[3.6cqw] font-bold">Pesanan terbaru</p>
      <div className="mx-[5cqw] mt-[2cqw] space-y-[2cqw]">
        {(
          [
            ['rina', 'Rina Wulandari', 'Sofa Velvet Hijau', 'Rp 4,59 jt'],
            ['budi', 'Budi Hartono', '2 Lampu Gantung', 'Rp 778 rb'],
            ['sari', 'Sari Kusuma', 'Bantal Bulu Angsa', 'Rp 189 rb'],
          ] as const
        ).map(([av, n, it, p]) => (
          <div key={n} className="flex items-center gap-[3cqw] rounded-[4cqw] bg-white px-[3.4cqw] py-[2.8cqw]">
            <Avatar name={av} size={8} />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[3.2cqw] font-semibold">{n}</span>
              <span className="block truncate text-[2.7cqw] text-black/45">{it}</span>
            </span>
            <span className="text-[3cqw] font-bold">{p}</span>
          </div>
        ))}
      </div>
      <MobileNav icons={['home', 'cart', 'box', 'users']} />
    </div>
  );
}

function MobileNav({ icons, dark = false }: { icons: string[]; dark?: boolean }) {
  return (
    <div className={`mt-auto flex justify-around border-t px-[6cqw] pb-[6cqw] pt-[3cqw] ${dark ? 'border-white/10 bg-[#0f1612] text-white' : 'border-black/5 bg-white'}`}>
      {icons.map((ic, i) => (
        <span key={ic} className={`grid h-[8cqw] w-[8cqw] place-items-center rounded-full ${i === 0 ? (dark ? 'bg-[#c4e538] text-[#12301f]' : 'bg-[#12301f] text-white') : 'opacity-40'}`}>
          <Ico name={ic} className="h-[4.2cqw] w-[4.2cqw]" />
        </span>
      ))}
    </div>
  );
}

/* ======================================================================
   HRIS dan absensi
   ====================================================================== */
export function HrisDesktop() {
  const rows: [PhotoName, string, string, string, string, string, 'green' | 'yellow' | 'red' | 'grey' | 'blue'][] = [
    ['rina', 'Rina Wulandari', 'Keuangan', '07.48', '17.02', 'Tepat waktu', 'green'],
    ['dimas', 'Dimas Pratama', 'Operasional', '07.52', 'Bekerja', 'Tepat waktu', 'green'],
    ['andi', 'Andi Saputra', 'Penjualan', '08.17', 'Bekerja', 'Terlambat 17 mnt', 'red'],
    ['sari', 'Sari Kusuma', 'Pemasaran', '-', '-', 'Cuti tahunan', 'blue'],
    ['budi', 'Budi Hartono', 'Gudang', '07.40', 'Bekerja', 'Tepat waktu', 'green'],
  ];
  return (
    <AppShell
      url="hr.karyaindah.co.id/kehadiran"
      brand="KaryaHR"
      letter="K"
      accent="#c4e538"
      active={2}
      user="maya"
      userName="Maya Lestari"
      userRole="HR Manager"
      nav={[
        ['Dasbor', 'home'],
        ['Karyawan', 'users'],
        ['Kehadiran', 'clock'],
        ['Cuti dan izin', 'cal'],
        ['Lembur', 'chart'],
        ['Payroll', 'cash'],
        ['Laporan', 'file'],
      ]}
    >
      <AppHeader kicker="Senin, 7 Desember 2026 · Kantor pusat" title="Kehadiran hari ini">
        <SearchPill text="Cari nama karyawan" />
        <span className="flex items-center gap-[0.4cqw] rounded-full bg-[#12301f] px-[1cqw] py-[0.55cqw] text-[0.75cqw] font-semibold text-white">
          <Ico name="down" className="h-[0.9cqw] w-[0.9cqw]" />
          Ekspor Excel
        </span>
      </AppHeader>

      <div className="grid shrink-0 grid-cols-4 gap-[0.9cqw]">
        <div className="rounded-[1cqw] bg-[#12301f] p-[1cqw] text-white">
          <p className="text-[0.72cqw] text-white/60">Hadir</p>
          <p className="mt-[0.3cqw] text-[1.45cqw] font-extrabold tracking-[-0.03em]">
            128 <span className="text-[0.9cqw] font-semibold text-white/50">/ 136</span>
          </p>
          <div className="mt-[0.6cqw] h-[0.45cqw] rounded-full bg-white/10">
            <div className="h-full w-[94%] rounded-full bg-[#c4e538]" />
          </div>
        </div>
        {(
          [
            ['Terlambat', '5', 'orang', '#f26b3a'],
            ['Cuti dan izin', '3', 'orang', '#3b82f6'],
            ['Lembur minggu ini', '42', 'jam', '#7cb518'],
          ] as const
        ).map(([l, v, u, c]) => (
          <div key={l} className="rounded-[1cqw] bg-white p-[1cqw]">
            <p className="flex items-center gap-[0.4cqw] text-[0.72cqw] text-black/45">
              <span className="h-[0.5cqw] w-[0.5cqw] rounded-full" style={{ background: c }} />
              {l}
            </p>
            <p className="mt-[0.3cqw] text-[1.45cqw] font-extrabold tracking-[-0.03em]">
              {v} <span className="text-[0.85cqw] font-semibold text-black/40">{u}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.75fr_1fr] gap-[0.9cqw]">
        <div className="flex min-h-0 flex-col rounded-[1cqw] bg-white px-[1.1cqw] py-[0.9cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[0.8cqw] font-bold">Daftar absensi</span>
            <span className="flex gap-[0.4cqw] text-[0.65cqw]">
              <span className="rounded-full bg-[#12301f] px-[0.7cqw] py-[0.2cqw] font-semibold text-white">Semua</span>
              <span className="rounded-full bg-black/5 px-[0.7cqw] py-[0.2cqw] text-black/55">Terlambat</span>
              <span className="rounded-full bg-black/5 px-[0.7cqw] py-[0.2cqw] text-black/55">Cuti</span>
            </span>
          </div>
          <div className="mt-[0.6cqw] grid grid-cols-[1.9fr_1.1fr_0.7fr_0.8fr_1.3fr] border-b border-black/5 pb-[0.4cqw] text-[0.65cqw] font-semibold text-black/40">
            <span>Karyawan</span>
            <span>Divisi</span>
            <span>Masuk</span>
            <span>Pulang</span>
            <span>Status</span>
          </div>
          <div className="flex flex-1 flex-col justify-around">
            {rows.map(([av, n, div, inT, outT, st, tone]) => (
              <div key={n} className="grid grid-cols-[1.9fr_1.1fr_0.7fr_0.8fr_1.3fr] items-center text-[0.72cqw]">
                <span className="flex items-center gap-[0.55cqw] font-semibold">
                  <Avatar name={av} size={1.8} />
                  {n}
                </span>
                <span className="text-black/55">{div}</span>
                <span className="tabular">{inT}</span>
                <span className="tabular text-black/55">{outT}</span>
                <span>
                  <Pill tone={tone}>{st}</Pill>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-[0.9cqw]">
          <div className="rounded-[1cqw] bg-[#c4e538] p-[1.1cqw] text-[#12301f]">
            <p className="text-[0.72cqw] font-semibold opacity-70">Payroll Desember</p>
            <p className="mt-[0.2cqw] text-[1.5cqw] font-extrabold tracking-[-0.03em]">Rp 684,2 jt</p>
            <div className="mt-[0.6cqw] h-[0.45cqw] rounded-full bg-[#12301f]/15">
              <div className="h-full w-[72%] rounded-full bg-[#12301f]" />
            </div>
            <p className="mt-[0.4cqw] text-[0.65cqw] opacity-70">98 dari 136 slip siap · dibayar 25 Des</p>
          </div>
          <div className="flex min-h-0 flex-1 flex-col rounded-[1cqw] bg-white p-[1.1cqw]">
            <p className="text-[0.8cqw] font-bold">Pengajuan cuti</p>
            <div className="mt-[0.4cqw] flex flex-1 flex-col justify-around">
              {(
                [
                  ['maya', 'Maya Lestari', 'Cuti 2 hari · 14 sampai 15 Des'],
                  ['dimas', 'Dimas Pratama', 'Izin sakit · 8 Des'],
                ] as const
              ).map(([av, n, d]) => (
                <div key={n}>
                  <div className="flex items-center gap-[0.55cqw]">
                    <Avatar name={av} size={1.9} />
                    <span className="leading-tight">
                      <span className="block text-[0.75cqw] font-semibold">{n}</span>
                      <span className="block text-[0.62cqw] text-black/45">{d}</span>
                    </span>
                  </div>
                  <div className="mt-[0.45cqw] flex gap-[0.4cqw] pl-[2.45cqw] text-[0.62cqw] font-bold">
                    <span className="rounded-full bg-[#12301f] px-[0.8cqw] py-[0.25cqw] text-white">Setujui</span>
                    <span className="rounded-full bg-black/5 px-[0.8cqw] py-[0.25cqw] text-black/55">Tolak</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export function HrisMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f2f5ee] text-[#12301f]">
      <StatusBar />
      <div className="flex items-center gap-[3cqw] px-[6cqw] py-[3cqw]">
        <Avatar name="dimas" size={10} />
        <div className="flex-1">
          <p className="text-[3cqw] text-black/50">Selamat pagi,</p>
          <p className="text-[4.4cqw] font-bold leading-tight">Dimas Pratama</p>
        </div>
        <span className="grid h-[9cqw] w-[9cqw] place-items-center rounded-full border border-black/10 bg-white">
          <Ico name="bell" className="h-[4.4cqw] w-[4.4cqw]" />
        </span>
      </div>
      <div className="mx-[5cqw] rounded-[6cqw] bg-[#12301f] p-[5.5cqw] text-white">
        <div className="flex items-center justify-between text-[3cqw] text-white/60">
          <span>Senin, 7 Des</span>
          <span className="rounded-full bg-white/10 px-[2.4cqw] py-[0.8cqw]">Shift pagi</span>
        </div>
        <p className="mt-[3cqw] text-[15cqw] font-extrabold leading-none tracking-[-0.04em] tabular">07.52</p>
        <p className="mt-[1.6cqw] flex items-center gap-[1.6cqw] text-[3.1cqw] text-white/70">
          <span className="text-[#c4e538]">
            <Ico name="pin" className="h-[3.6cqw] w-[3.6cqw]" />
          </span>
          Kantor pusat · 24 m dari titik absen
        </p>
        <span className="mt-[5cqw] flex h-[12cqw] items-center justify-center rounded-full bg-[#c4e538] text-[4cqw] font-extrabold text-[#12301f]">Absen pulang</span>
      </div>
      <div className="mx-[5cqw] mt-[4cqw] grid grid-cols-3 gap-[2.6cqw]">
        {[
          ['21', 'Hadir'],
          ['2', 'Sisa cuti'],
          ['6j', 'Lembur'],
        ].map(([n, l]) => (
          <div key={l} className="rounded-[4cqw] bg-white p-[3.4cqw] text-center">
            <p className="text-[6cqw] font-extrabold leading-none">{n}</p>
            <p className="mt-[1cqw] text-[2.8cqw] text-black/50">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-[5cqw] mt-[4cqw] space-y-[2.4cqw]">
        {[
          ['Jumat, 4 Des', '07.58', '17.04'],
          ['Kamis, 3 Des', '07.49', '17.10'],
        ].map(([d, a, b]) => (
          <div key={d} className="flex items-center justify-between rounded-[4cqw] bg-white px-[4cqw] py-[3cqw] text-[3.2cqw]">
            <span className="font-semibold">{d}</span>
            <span className="text-black/50 tabular">
              {a} sampai {b}
            </span>
          </div>
        ))}
      </div>
      <div className="mx-[5cqw] mt-[4cqw] flex items-center gap-[3cqw] rounded-[4cqw] bg-[#c4e538]/40 px-[4cqw] py-[3.4cqw]">
        <span className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full bg-[#12301f] text-[3cqw] font-bold text-[#c4e538]">Rp</span>
        <span className="flex-1 text-[3cqw] leading-[1.35]">
          <b className="block text-[3.4cqw]">Slip gaji November</b>
          Sudah bisa diunduh
        </span>
      </div>
      <MobileNav icons={['home', 'clock', 'cal', 'cash']} />
    </div>
  );
}

/* ======================================================================
   CRM penjualan
   ====================================================================== */
type Deal = { co: string; who: string; val: string; owner: PhotoName; tag: [string, 'green' | 'yellow' | 'red' | 'grey' | 'blue']; due: string };
const PIPELINE: { name: string; total: string; color: string; deals: Deal[] }[] = [
  {
    name: 'Prospek',
    total: 'Rp 182 jt',
    color: '#9aa39a',
    deals: [
      { co: 'PT Sinar Logistik', who: 'Pak Hendra, Direktur', val: 'Rp 85 jt', owner: 'andi', tag: ['Baru', 'grey'], due: 'Telepon hari ini' },
      { co: 'CV Batik Laras', who: 'Bu Ratna, Pemilik', val: 'Rp 42 jt', owner: 'sari', tag: ['Referensi', 'blue'], due: 'Kirim profil' },
      { co: 'Sekolah Tunas Bangsa', who: 'Pak Imam, Kepala TU', val: 'Rp 55 jt', owner: 'dimas', tag: ['Baru', 'grey'], due: 'Jadwalkan meeting' },
    ],
  },
  {
    name: 'Presentasi',
    total: 'Rp 182 jt',
    color: '#3b82f6',
    deals: [
      { co: 'Klinik Sehat Medika', who: 'dr. Yusuf, Pemilik', val: 'Rp 120 jt', owner: 'dimas', tag: ['Panas', 'red'], due: 'Demo Rabu 10.00' },
      { co: 'Toko Bangunan Jaya', who: 'Pak Rudi, Owner', val: 'Rp 38 jt', owner: 'andi', tag: ['Hangat', 'yellow'], due: 'Follow up Jumat' },
      { co: 'Bengkel Motor Prima', who: 'Mas Eko, Pemilik', val: 'Rp 24 jt', owner: 'sari', tag: ['Hangat', 'yellow'], due: 'Kirim demo' },
    ],
  },
  {
    name: 'Negosiasi',
    total: 'Rp 435 jt',
    color: '#f2a100',
    deals: [
      { co: 'PT Agro Tani Makmur', who: 'Bu Lina, GM', val: 'Rp 260 jt', owner: 'sari', tag: ['Panas', 'red'], due: 'Revisi penawaran' },
      { co: 'Hotel Puri Asri', who: 'Pak Bagas, FOM', val: 'Rp 175 jt', owner: 'dimas', tag: ['Hangat', 'yellow'], due: 'Meeting Kamis' },
    ],
  },
  {
    name: 'Deal',
    total: 'Rp 144 jt',
    color: '#7cb518',
    deals: [
      { co: 'Koperasi Maju Bersama', who: 'Pak Slamet, Ketua', val: 'Rp 96 jt', owner: 'andi', tag: ['DP diterima', 'green'], due: 'Kickoff 14 Des' },
      { co: 'Apotek Sehat Sentosa', who: 'Bu Dewi, Apoteker', val: 'Rp 48 jt', owner: 'dimas', tag: ['Lunas', 'green'], due: 'Pelatihan tim' },
    ],
  },
];

export function CrmDesktop() {
  return (
    <AppShell
      url="crm.relasi.id/pipeline"
      brand="Relasi CRM"
      letter="R"
      accent="#7cb518"
      active={1}
      user="sari"
      userName="Sari Kusuma"
      userRole="Sales Manager"
      nav={[
        ['Dasbor', 'home'],
        ['Pipeline', 'chart'],
        ['Kontak', 'users'],
        ['Aktivitas', 'cal'],
        ['Penawaran', 'file'],
        ['Pengaturan', 'gear'],
      ]}
    >
      <AppHeader kicker="Kuartal 4 2026 · 11 peluang aktif" title="Pipeline penjualan">
        <span className="flex -space-x-[0.5cqw]">
          {(['andi', 'sari', 'dimas'] as const).map((a) => (
            <Avatar key={a} name={a} size={2.1} ring />
          ))}
        </span>
        <SearchPill text="Cari perusahaan" />
        <span className="flex items-center gap-[0.35cqw] rounded-full bg-[#12301f] px-[1cqw] py-[0.55cqw] text-[0.75cqw] font-semibold text-white">
          <Ico name="plus" className="h-[0.9cqw] w-[0.9cqw]" />
          Prospek baru
        </span>
      </AppHeader>

      <div className="grid shrink-0 grid-cols-3 gap-[0.9cqw]">
        {(
          [
            ['Nilai pipeline', 'Rp 943 jt', '+24% dari Q3'],
            ['Tingkat closing', '31%', '+4 poin'],
            ['Follow up hari ini', '6 tugas', '2 terlambat'],
          ] as const
        ).map(([l, v, d], i) => (
          <div key={l} className="flex items-center justify-between rounded-[1cqw] bg-white px-[1.1cqw] py-[0.8cqw]">
            <span>
              <span className="block text-[0.72cqw] text-black/45">{l}</span>
              <span className="block text-[1.35cqw] font-extrabold tracking-[-0.03em]">{v}</span>
            </span>
            <span className={`text-[0.68cqw] font-bold ${i === 2 ? 'text-[#c2410c]' : 'text-[#4d7a0c]'}`}>{d}</span>
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-4 gap-[0.8cqw]">
        {PIPELINE.map((col) => (
          <div key={col.name} className="flex min-h-0 flex-col rounded-[1cqw] bg-black/[0.035] p-[0.7cqw]">
            <div className="flex items-center justify-between px-[0.3cqw] pb-[0.6cqw]">
              <span className="flex items-center gap-[0.4cqw] text-[0.78cqw] font-bold">
                <span className="h-[0.55cqw] w-[0.55cqw] rounded-full" style={{ background: col.color }} />
                {col.name}
                <span className="rounded-full bg-white px-[0.45cqw] text-[0.62cqw] text-black/50">{col.deals.length}</span>
              </span>
              <span className="text-[0.65cqw] font-semibold text-black/45">{col.total}</span>
            </div>
            <div className="space-y-[0.6cqw]">
              {col.deals.map((d) => (
                <div key={d.co} className="rounded-[0.8cqw] bg-white p-[0.8cqw] shadow-[0_1px_0_rgba(0,0,0,.04)]">
                  <div className="flex items-start justify-between gap-[0.4cqw]">
                    <span className="text-[0.78cqw] font-bold leading-tight">{d.co}</span>
                    <Pill tone={d.tag[1]}>{d.tag[0]}</Pill>
                  </div>
                  <p className="mt-[0.2cqw] text-[0.62cqw] text-black/45">{d.who}</p>
                  <p className="mt-[0.5cqw] text-[1cqw] font-extrabold tracking-[-0.02em]">{d.val}</p>
                  <div className="mt-[0.5cqw] flex items-center justify-between border-t border-black/5 pt-[0.5cqw]">
                    <span className="flex items-center gap-[0.3cqw] text-[0.6cqw] text-black/50">
                      <Ico name="cal" className="h-[0.8cqw] w-[0.8cqw]" />
                      {d.due}
                    </span>
                    <Avatar name={d.owner} size={1.5} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

export function CrmMobile() {
  const tasks: [PhotoName, string, string, string, boolean][] = [
    ['dimas', 'Klinik Sehat Medika', 'Demo aplikasi', '10.00', true],
    ['andi', 'PT Sinar Logistik', 'Telepon perkenalan', '13.30', false],
    ['sari', 'PT Agro Tani Makmur', 'Kirim revisi penawaran', '15.00', false],
  ];
  return (
    <div className="flex h-full flex-col bg-[#f4f6f1] text-[#14231b]">
      <StatusBar />
      <div className="px-[6cqw] pt-[2cqw]">
        <p className="text-[3cqw] text-black/50">Senin, 7 Desember</p>
        <p className="text-[6.4cqw] font-extrabold tracking-[-0.03em]">Follow up hari ini</p>
      </div>
      <div className="mx-[5cqw] mt-[3cqw] grid grid-cols-2 gap-[2.6cqw]">
        <div className="rounded-[4cqw] bg-[#12301f] p-[3.6cqw] text-white">
          <p className="text-[2.7cqw] text-white/60">Target Desember</p>
          <p className="mt-[0.6cqw] text-[5.4cqw] font-extrabold leading-none">68%</p>
          <div className="mt-[2cqw] h-[1.4cqw] rounded-full bg-white/10">
            <div className="h-full w-[68%] rounded-full bg-[#c4e538]" />
          </div>
        </div>
        <div className="rounded-[4cqw] bg-white p-[3.6cqw]">
          <p className="text-[2.7cqw] text-black/50">Deal bulan ini</p>
          <p className="mt-[0.6cqw] text-[5.4cqw] font-extrabold leading-none">Rp 96 jt</p>
          <p className="mt-[2cqw] text-[2.6cqw] font-bold text-[#4d7a0c]">+2 deal baru</p>
        </div>
      </div>
      <div className="mx-[5cqw] mt-[4cqw] space-y-[2.6cqw]">
        {tasks.map(([av, co, t, h, done]) => (
          <div key={co} className="rounded-[4.5cqw] bg-white p-[3.6cqw]">
            <div className="flex items-center gap-[2.6cqw]">
              <Avatar name={av} size={9} />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[3.2cqw] font-bold">{co}</span>
                <span className="block truncate text-[2.7cqw] text-black/50">{t}</span>
              </span>
              <span className={`rounded-full px-[2.2cqw] py-[0.8cqw] text-[2.6cqw] font-bold ${done ? 'bg-[#eaf6d3] text-[#3f6b08]' : 'bg-black/5 text-black/55'}`}>{h}</span>
            </div>
            <div className="mt-[2.6cqw] grid grid-cols-2 gap-[2cqw] text-[2.8cqw] font-bold">
              <span className="flex h-[8cqw] items-center justify-center gap-[1.2cqw] rounded-full bg-[#25d366] text-white">
                <Ico name="chat" className="h-[3.4cqw] w-[3.4cqw]" />
                WhatsApp
              </span>
              <span className="flex h-[8cqw] items-center justify-center gap-[1.2cqw] rounded-full bg-black/5">
                <Ico name="phone" className="h-[3.4cqw] w-[3.4cqw]" />
                Telepon
              </span>
            </div>
          </div>
        ))}
      </div>
      <MobileNav icons={['home', 'chart', 'users', 'cal']} />
    </div>
  );
}

/* ======================================================================
   Website reservasi klinik
   ====================================================================== */
const SLOTS = ['09.00', '09.30', '10.30', '13.00', '14.30', '16.00'];
const DAYS = [
  ['Sen', '7'],
  ['Sel', '8'],
  ['Rab', '9'],
  ['Kam', '10'],
  ['Jum', '11'],
];

export function ClinicDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#f6fafb] text-[#0f2a33]">
      <Bar url="klinikamara.id" />
      <div className="flex items-center justify-between px-[4cqw] py-[1.6cqw]">
        <span className="flex items-center gap-[0.6cqw] text-[1.45cqw] font-extrabold tracking-[-0.03em]">
          <span className="grid h-[2.1cqw] w-[2.1cqw] place-items-center rounded-full bg-[#0e7c86] text-[1cqw] text-white">A</span>
          amara<span className="font-medium text-[#0e7c86]">dental</span>
        </span>
        <div className="flex gap-[2.2cqw] text-[0.9cqw] text-[#0f2a33]/60">
          <span>Layanan</span>
          <span>Dokter</span>
          <span>Harga</span>
          <span>Lokasi</span>
        </div>
        <span className="rounded-full bg-[#0e7c86] px-[1.5cqw] py-[0.7cqw] text-[0.9cqw] font-bold text-white">Buat janji</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_1.12fr] gap-[3cqw] px-[4cqw] pb-[2.6cqw]">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-max items-center gap-[0.5cqw] rounded-full bg-[#0e7c86]/10 px-[1.1cqw] py-[0.45cqw] text-[0.8cqw] font-bold text-[#0e7c86]">
            <span className="h-[0.55cqw] w-[0.55cqw] rounded-full bg-[#22c55e]" />
            Buka hari ini sampai 21.00
          </span>
          <p className="mt-[1.4cqw] text-[3.8cqw] font-extrabold leading-[1] tracking-[-0.04em]">Senyum sehat, tanpa antre lama.</p>
          <p className="mt-[1.2cqw] max-w-[32cqw] text-[1.05cqw] leading-[1.6] text-[#0f2a33]/60">
            Pilih dokter dan jam yang pas, lalu konfirmasi jadwal langsung masuk ke WhatsApp Anda.
          </p>
          <div className="mt-[2cqw] grid max-w-[34cqw] grid-cols-3 gap-[0.8cqw]">
            {[
              ['Scaling', 'Rp 350 rb'],
              ['Behel', 'mulai 6,5 jt'],
              ['Bleaching', 'Rp 1,8 jt'],
            ].map(([t, p]) => (
              <div key={t} className="rounded-[1cqw] bg-white p-[0.9cqw] shadow-[0_1px_0_rgba(0,0,0,.04)]">
                <p className="text-[0.85cqw] font-bold">{t}</p>
                <p className="text-[0.75cqw] text-[#0e7c86]">{p}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2cqw]">
          <Photo name="dental" sizes="(max-width: 768px) 45vw, 420px" />
          <div className="absolute bottom-[1.4cqw] left-[1.4cqw] right-[1.4cqw] rounded-[1.4cqw] bg-white/95 p-[1.3cqw] shadow-[0_1cqw_3cqw_-1cqw_rgba(0,0,0,.25)] backdrop-blur">
            <div className="flex items-center gap-[0.8cqw]">
              <Avatar name="maya" size={2.8} />
              <span className="flex-1 leading-tight">
                <span className="block text-[0.95cqw] font-bold">drg. Maya Lestari, Sp.Ort</span>
                <span className="block text-[0.72cqw] text-black/50">Spesialis ortodonti</span>
              </span>
              <Pill tone="green">Tersedia</Pill>
            </div>
            <div className="mt-[1cqw] grid grid-cols-5 gap-[0.5cqw]">
              {DAYS.map(([d, n], i) => (
                <span key={d} className={`rounded-[0.7cqw] py-[0.45cqw] text-center leading-tight ${i === 1 ? 'bg-[#0e7c86] text-white' : 'bg-[#eef5f6]'}`}>
                  <span className="block text-[0.62cqw] opacity-70">{d}</span>
                  <span className="block text-[0.95cqw] font-bold">{n}</span>
                </span>
              ))}
            </div>
            <div className="mt-[0.7cqw] grid grid-cols-6 gap-[0.4cqw]">
              {SLOTS.map((s, i) => (
                <span
                  key={s}
                  className={`rounded-[0.5cqw] py-[0.35cqw] text-center text-[0.7cqw] font-semibold ${
                    i === 2 ? 'bg-[#0f2a33] text-white' : i === 0 ? 'bg-black/[0.04] text-black/25 line-through' : 'border border-black/10'
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
            <span className="mt-[0.9cqw] flex h-[2.4cqw] items-center justify-center rounded-full bg-[#0e7c86] text-[0.85cqw] font-bold text-white">
              Konfirmasi Selasa, 8 Des · 10.30
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ClinicMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f6fafb] text-[#0f2a33]">
      <StatusBar />
      <div className="flex items-center justify-between px-[6cqw] py-[2cqw]">
        <span className="text-[5cqw] font-extrabold tracking-[-0.03em]">
          amara<span className="font-medium text-[#0e7c86]">dental</span>
        </span>
        <span className="flex flex-col gap-[1.2cqw]">
          <span className="h-[0.7cqw] w-[6cqw] rounded-full bg-current" />
          <span className="h-[0.7cqw] w-[4cqw] rounded-full bg-current" />
        </span>
      </div>
      <div className="relative mx-[5cqw] h-[34cqw] overflow-hidden rounded-[5cqw]">
        <Photo name="clinic" sizes="200px" />
      </div>
      <div className="mx-[5cqw] mt-[3.6cqw] flex items-center gap-[2.6cqw]">
        <Avatar name="maya" size={10} />
        <span className="leading-tight">
          <span className="block text-[3.4cqw] font-bold">drg. Maya Lestari</span>
          <span className="block text-[2.7cqw] text-black/50">Spesialis ortodonti</span>
        </span>
      </div>
      <p className="mx-[6cqw] mt-[4cqw] text-[3.2cqw] font-bold">Pilih tanggal</p>
      <div className="mx-[5cqw] mt-[2cqw] grid grid-cols-5 gap-[1.6cqw]">
        {DAYS.map(([d, n], i) => (
          <span key={d} className={`rounded-[3cqw] py-[2cqw] text-center leading-tight ${i === 1 ? 'bg-[#0e7c86] text-white' : 'bg-white'}`}>
            <span className="block text-[2.4cqw] opacity-70">{d}</span>
            <span className="block text-[4cqw] font-bold">{n}</span>
          </span>
        ))}
      </div>
      <p className="mx-[6cqw] mt-[4cqw] text-[3.2cqw] font-bold">Pilih jam</p>
      <div className="mx-[5cqw] mt-[2cqw] grid grid-cols-3 gap-[1.8cqw]">
        {SLOTS.map((s, i) => (
          <span
            key={s}
            className={`rounded-[2.4cqw] py-[2cqw] text-center text-[3cqw] font-semibold ${
              i === 2 ? 'bg-[#0f2a33] text-white' : i === 0 ? 'bg-black/[0.04] text-black/25 line-through' : 'border border-black/10 bg-white'
            }`}
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto px-[5cqw] pb-[7cqw]">
        <span className="flex h-[12cqw] items-center justify-center rounded-full bg-[#0e7c86] text-[3.6cqw] font-bold text-white">Konfirmasi janji</span>
      </div>
    </div>
  );
}

/* ======================================================================
   Inventori gudang
   ====================================================================== */
export function InventoryDesktop() {
  const items: [string, string, string, number, string, 'green' | 'yellow' | 'red'][] = [
    ['SKU 10482', 'Semen Portland 50 kg', 'A 03', 82, '820 sak', 'green'],
    ['SKU 20931', 'Cat Tembok 5 L Putih', 'B 11', 14, '42 kaleng', 'yellow'],
    ['SKU 31207', 'Pipa PVC 3/4 inci', 'C 02', 64, '1.240 btg', 'green'],
    ['SKU 41876', 'Keramik 40x40 Abu', 'D 07', 6, '18 dus', 'red'],
    ['SKU 52044', 'Baut Baja M10', 'E 01', 90, '5.600 pcs', 'green'],
    ['SKU 60318', 'Kabel NYM 2x1,5 mm', 'F 04', 48, '96 rol', 'green'],
    ['SKU 71552', 'Lem Pipa 100 g', 'C 05', 12, '30 tube', 'yellow'],
  ];
  const label = { green: 'Aman', yellow: 'Menipis', red: 'Kritis' } as const;
  const color = { green: '#7cb518', yellow: '#f2a100', red: '#e5532d' } as const;
  const out = [62, 74, 58, 81, 69, 92, 77];
  return (
    <AppShell
      url="stok.gudangku.id/barang"
      brand="Gudangku"
      letter="G"
      accent="#f2a100"
      active={1}
      user="budi"
      userName="Budi Hartono"
      userRole="Kepala Gudang"
      nav={[
        ['Dasbor', 'home'],
        ['Stok barang', 'box'],
        ['Barang masuk', 'down'],
        ['Barang keluar', 'up'],
        ['Supplier', 'truck'],
        ['Laporan', 'file'],
      ]}
    >
      <AppHeader kicker="Gudang utama · diperbarui 2 menit lalu" title="Stok barang">
        <SearchPill text="Cari SKU atau nama barang" />
        <span className="flex items-center gap-[0.4cqw] rounded-full bg-[#12301f] px-[1cqw] py-[0.55cqw] text-[0.75cqw] font-semibold text-white">
          <Ico name="scan" className="h-[0.95cqw] w-[0.95cqw]" />
          Scan barcode
        </span>
      </AppHeader>

      <div className="grid shrink-0 grid-cols-4 gap-[0.9cqw]">
        {(
          [
            ['Total SKU', '2.418', 'di 6 zona rak'],
            ['Nilai stok', 'Rp 3,2 M', '+4% minggu ini'],
            ['Stok menipis', '23', 'perlu dipesan'],
            ['Keluar hari ini', '486', 'dari 38 surat jalan'],
          ] as const
        ).map(([l, v, d], i) => (
          <div key={l} className={`rounded-[1cqw] p-[1cqw] ${i === 2 ? 'bg-[#fff2c2]' : 'bg-white'}`}>
            <p className="text-[0.72cqw] text-black/45">{l}</p>
            <p className="mt-[0.3cqw] text-[1.45cqw] font-extrabold tracking-[-0.03em]">{v}</p>
            <p className={`mt-[0.2cqw] text-[0.65cqw] ${i === 2 ? 'font-bold text-[#8a6100]' : 'text-black/40'}`}>{d}</p>
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.75fr_1fr] gap-[0.9cqw]">
        <div className="flex min-h-0 flex-col rounded-[1cqw] bg-white px-[1.1cqw] py-[0.9cqw]">
          <div className="grid grid-cols-[1fr_1.9fr_0.6fr_1.5fr_0.8fr] border-b border-black/5 pb-[0.4cqw] text-[0.65cqw] font-semibold text-black/40">
            <span>SKU</span>
            <span>Nama barang</span>
            <span>Rak</span>
            <span>Jumlah</span>
            <span>Status</span>
          </div>
          <div className="flex flex-1 flex-col justify-around">
            {items.map(([sku, n, rak, pct, qty, st]) => (
              <div key={sku} className="grid grid-cols-[1fr_1.9fr_0.6fr_1.5fr_0.8fr] items-center text-[0.72cqw]">
                <span className="font-mono text-[0.65cqw] text-black/50">{sku}</span>
                <span className="font-semibold">{n}</span>
                <span className="text-black/55">{rak}</span>
                <span className="flex items-center gap-[0.5cqw] pr-[1cqw]">
                  <span className="h-[0.45cqw] flex-1 rounded-full bg-black/5">
                    <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: color[st] }} />
                  </span>
                  <span className="w-[4.2cqw] text-right text-[0.65cqw] text-black/55">{qty}</span>
                </span>
                <span>
                  <Pill tone={st}>{label[st]}</Pill>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-[0.9cqw]">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1cqw]">
            <Photo name="warehouse" sizes="(max-width: 768px) 30vw, 260px" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(10,20,14,.85)_100%)]" />
            <div className="absolute bottom-[0.9cqw] left-[1cqw] right-[1cqw] text-white">
              <p className="text-[0.68cqw] text-white/70">Kapasitas gudang utama</p>
              <p className="text-[1.3cqw] font-extrabold">78% terisi</p>
              <div className="mt-[0.4cqw] h-[0.4cqw] rounded-full bg-white/20">
                <div className="h-full w-[78%] rounded-full bg-[#f2a100]" />
              </div>
            </div>
          </div>
          <div className="rounded-[1cqw] bg-white p-[1cqw]">
            <p className="text-[0.75cqw] font-bold">Barang keluar 7 hari</p>
            <div className="mt-[0.6cqw] flex h-[4.2cqw] items-end gap-[0.5cqw]">
              {out.map((v, i) => (
                <span key={i} className="flex-1 rounded-[0.3cqw]" style={{ height: `${v}%`, background: i === out.length - 1 ? '#f2a100' : '#12301f' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export function InventoryMobile() {
  return (
    <div className="relative flex h-full flex-col bg-[#0b0f0c] text-white">
      <div className="absolute inset-x-0 top-0 h-[62%]">
        <Photo name="warehouse" sizes="200px" />
        <div className="absolute inset-0 bg-black/35" />
      </div>
      <div className="relative">
        <StatusBar light />
      </div>
      <div className="relative flex items-center justify-between px-[6cqw]">
        <span className="text-[4cqw] font-bold">Scan barang</span>
        <span className="rounded-full bg-white/15 px-[3cqw] py-[1cqw] text-[2.6cqw] font-semibold">Senter</span>
      </div>
      {/* bingkai kamera */}
      <div className="relative mx-auto mt-[14cqw] h-[38cqw] w-[62cqw]">
        {['left-0 top-0 border-l-[1cqw] border-t-[1cqw] rounded-tl-[4cqw]', 'right-0 top-0 border-r-[1cqw] border-t-[1cqw] rounded-tr-[4cqw]', 'left-0 bottom-0 border-l-[1cqw] border-b-[1cqw] rounded-bl-[4cqw]', 'right-0 bottom-0 border-r-[1cqw] border-b-[1cqw] rounded-br-[4cqw]'].map((c) => (
          <span key={c} className={`absolute h-[10cqw] w-[10cqw] border-[#f2a100] ${c}`} />
        ))}
        <span className="absolute inset-x-[4cqw] top-1/2 h-[0.6cqw] rounded-full bg-[#f2a100] shadow-[0_0_4cqw_#f2a100]" />
      </div>
      <div className="relative mt-auto rounded-t-[7cqw] bg-white p-[5.5cqw] pb-[7cqw] text-[#14231b]">
        <span className="mx-auto block h-[1cqw] w-[12cqw] rounded-full bg-black/10" />
        <div className="mt-[3.6cqw] flex items-start justify-between">
          <span>
            <span className="block font-mono text-[2.6cqw] text-black/45">SKU 20931 · Rak B 11</span>
            <span className="mt-[0.6cqw] block text-[4.6cqw] font-extrabold leading-tight tracking-[-0.02em]">Cat Tembok 5 L Putih</span>
          </span>
          <span className="rounded-full bg-[#fff2c2] px-[2.4cqw] py-[1cqw] text-[2.6cqw] font-bold text-[#8a6100]">Menipis</span>
        </div>
        <div className="mt-[3.4cqw] grid grid-cols-3 gap-[2cqw] text-center">
          {[
            ['42', 'Stok'],
            ['60', 'Minimum'],
            ['120', 'Dipesan'],
          ].map(([n, l]) => (
            <span key={l} className="rounded-[3cqw] bg-[#f4f6f1] py-[2.4cqw]">
              <span className="block text-[4.6cqw] font-extrabold leading-none">{n}</span>
              <span className="mt-[0.8cqw] block text-[2.5cqw] text-black/45">{l}</span>
            </span>
          ))}
        </div>
        <div className="mt-[3.6cqw] grid grid-cols-2 gap-[2.4cqw] text-[3.2cqw] font-bold">
          <span className="flex h-[11cqw] items-center justify-center rounded-full bg-[#12301f] text-white">Barang masuk</span>
          <span className="flex h-[11cqw] items-center justify-center rounded-full border border-black/15">Barang keluar</span>
        </div>
      </div>
    </div>
  );
}
