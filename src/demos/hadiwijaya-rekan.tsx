'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { F } from './fonts';

/* Demo: company profile firma hukum korporat di Jakarta. Nama firma, partner, dan angka ilustrasi. */

const GREEN = '#16302a';
const CREAM = '#efe9dc';
const BRASS = '#b8925a';

const C = {
  id: {
    nav: ['Bidang praktik', 'Partner', 'Wawasan', 'Karier'],
    consult: 'Jadwalkan konsultasi',
    est: 'Advokat & konsultan hukum · Est. 2006',
    h1: 'Nasihat hukum yang tenang, untuk keputusan bisnis yang besar.',
    lead: 'Kami mendampingi perusahaan nasional dan investor asing dalam transaksi, sengketa, dan kepatuhan di Indonesia.',
    stats: [
      ['20', 'tahun berpraktik'],
      ['34', 'advokat & konsultan'],
      ['3', 'kantor: Jakarta, Surabaya, Batam'],
    ],
    areasLabel: 'Bidang praktik',
    areas: [
      ['Korporasi & M&A', 'Pendirian PMA, akuisisi, merger, dan restrukturisasi grup usaha, termasuk uji tuntas hukum dan negosiasi perjanjian.', ['Uji tuntas hukum', 'Perjanjian jual beli saham', 'Perizinan OSS-RBA']],
      ['Litigasi & arbitrase', 'Mewakili klien di pengadilan negeri, pengadilan niaga, BANI, dan SIAC untuk sengketa komersial bernilai besar.', ['Sengketa kontrak', 'PKPU & kepailitan', 'Arbitrase internasional']],
      ['Ketenagakerjaan', 'Penyusunan peraturan perusahaan, PHK massal, dan pendampingan perundingan dengan serikat pekerja.', ['Peraturan perusahaan', 'Pemutusan hubungan kerja', 'Tenaga kerja asing']],
      ['Properti & konstruksi', 'Akuisisi lahan, kontrak EPC, dan sengketa proyek infrastruktur maupun komersial.', ['Uji tuntas lahan', 'Kontrak FIDIC', 'Sengketa proyek']],
      ['Pelindungan data & teknologi', 'Kepatuhan UU PDP, perjanjian lisensi perangkat lunak, dan regulasi fintech OJK.', ['Audit UU PDP', 'Perjanjian SaaS', 'Perizinan fintech']],
    ] as [string, string, string[]][],
    partnersLabel: 'Partner',
    partners: [
      ['Arief Hadiwijaya, S.H., LL.M.', 'Managing Partner', 'Korporasi & M&A', 'pBizman'],
      ['Sari Wulandari, S.H., M.H.', 'Partner', 'Litigasi & arbitrase', 'pBizwoman'],
      ['Budi Santoso, S.H.', 'Partner', 'Properti & konstruksi', 'pSuitDark'],
    ] as [string, string, string, PhotoKey][],
    insightsLabel: 'Wawasan',
    insights: [
      ['UU PDP', 'Masa transisi berakhir: lima hal yang wajib disiapkan perusahaan', '12 Des 2026', 'signing'],
      ['Ketenagakerjaan', 'Membaca ulang aturan pesangon setelah putusan Mahkamah Konstitusi', '28 Nov 2026', 'teamTable'],
      ['M&A', 'Uji tuntas hukum untuk akuisisi startup: apa yang sering terlewat', '9 Nov 2026', 'contract'],
    ] as [string, string, string, PhotoKey][],
    read: 'Baca',
    formTitle: 'Ceritakan situasi Anda. Konsultasi awal 30 menit tanpa biaya.',
    company: 'Nama perusahaan',
    contact: 'Nama & jabatan',
    phone: 'Nomor telepon',
    area: 'Bidang',
    urgent: 'Perlu ditangani dalam 7 hari',
    note: 'Semua informasi dijaga kerahasiaannya sesuai Kode Etik Advokat Indonesia.',
    submit: 'Kirim permintaan',
    sent: 'Permintaan diterima. Sekretaris partner akan menghubungi Anda hari ini sebelum pukul 17.00.',
    offices: [
      ['Jakarta', 'Menara Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 60'],
      ['Surabaya', 'Graha Pemuda Lt. 7, Jl. Pemuda No. 27'],
      ['Batam', 'Nagoya Hill Office Tower Lt. 5'],
    ],
  },
  en: {
    nav: ['Practice areas', 'Partners', 'Insights', 'Careers'],
    consult: 'Book a consultation',
    est: 'Advocates & legal consultants · Est. 2006',
    h1: 'Calm legal advice for big business decisions.',
    lead: 'We advise national companies and foreign investors on transactions, disputes, and compliance in Indonesia.',
    stats: [
      ['20', 'years in practice'],
      ['34', 'lawyers & consultants'],
      ['3', 'offices: Jakarta, Surabaya, Batam'],
    ],
    areasLabel: 'Practice areas',
    areas: [
      ['Corporate & M&A', 'Foreign investment set-ups, acquisitions, mergers, and group restructuring, including legal due diligence and deal negotiation.', ['Legal due diligence', 'Share purchase agreements', 'OSS-RBA licensing']],
      ['Litigation & arbitration', 'Representing clients before district courts, commercial courts, BANI, and SIAC in high-value commercial disputes.', ['Contract disputes', 'Suspension of payments & bankruptcy', 'International arbitration']],
      ['Employment', 'Company regulations, mass redundancies, and support in negotiations with labour unions.', ['Company regulations', 'Terminations', 'Foreign workers']],
      ['Real estate & construction', 'Land acquisition, EPC contracts, and disputes on infrastructure and commercial projects.', ['Land due diligence', 'FIDIC contracts', 'Project disputes']],
      ['Data protection & technology', 'Compliance with the PDP Law, software licensing, and OJK fintech regulation.', ['PDP Law audits', 'SaaS agreements', 'Fintech licensing']],
    ] as [string, string, string[]][],
    partnersLabel: 'Partners',
    partners: [
      ['Arief Hadiwijaya, S.H., LL.M.', 'Managing Partner', 'Corporate & M&A', 'pBizman'],
      ['Sari Wulandari, S.H., M.H.', 'Partner', 'Litigation & arbitration', 'pBizwoman'],
      ['Budi Santoso, S.H.', 'Partner', 'Real estate & construction', 'pSuitDark'],
    ] as [string, string, string, PhotoKey][],
    insightsLabel: 'Insights',
    insights: [
      ['PDP Law', 'The transition period is over: five things every company must prepare', '12 Dec 2026', 'signing'],
      ['Employment', 'Rereading severance rules after the Constitutional Court ruling', '28 Nov 2026', 'teamTable'],
      ['M&A', 'Legal due diligence for startup acquisitions: what often gets missed', '9 Nov 2026', 'contract'],
    ] as [string, string, string, PhotoKey][],
    read: 'Read',
    formTitle: 'Tell us about your situation. The first 30-minute consultation is free.',
    company: 'Company name',
    contact: 'Name & title',
    phone: 'Phone number',
    area: 'Area',
    urgent: 'Needs handling within 7 days',
    note: 'All information is kept confidential under the Indonesian Advocates’ Code of Ethics.',
    submit: 'Send request',
    sent: 'Request received. A partner’s secretary will contact you today before 5pm.',
    offices: [
      ['Jakarta', 'Menara Sudirman 18th Fl., Jl. Jend. Sudirman Kav. 60'],
      ['Surabaya', 'Graha Pemuda 7th Fl., Jl. Pemuda No. 27'],
      ['Batam', 'Nagoya Hill Office Tower 5th Fl.'],
    ],
  },
};

export default function HadiwijayaRekan() {
  const { lang } = useLang();
  const t = C[lang];
  const [area, setArea] = useState(0);
  const [pick, setPick] = useState(0);
  const [urgent, setUrgent] = useState(false);
  const [sent, setSent] = useState(false);
  const serif = { fontFamily: F.playfair };

  return (
    <div className="min-h-screen" style={{ fontFamily: F.dmSans, background: CREAM, color: GREEN }}>
      {/* ---------- hero ---------- */}
      <section className="text-[#efe9dc]" style={{ background: GREEN }}>
        <header className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-6 sm:px-10">
          <span className="leading-none">
            <span className="block text-[22px] tracking-[0.02em]" style={serif}>
              Hadiwijaya <span className="italic" style={{ color: BRASS }}>&</span> Rekan
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.32em] text-white/50">Law Firm</span>
          </span>
          <nav className="hidden gap-8 text-[14px] text-white/70 lg:flex">
            {t.nav.map((n) => (
              <a key={n} href="#" className="hover:text-white">
                {n}
              </a>
            ))}
          </nav>
          <a href="#consult" className="rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-[#b8925a] hover:text-[#16302a]" style={{ borderColor: BRASS, color: BRASS }}>
            <span className="hidden sm:inline">{t.consult}</span>
            <span className="sm:hidden">
              <Ic n="cal" size={16} />
            </span>
          </a>
        </header>

        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-16">
          <div className="flex flex-col">
            <p className="text-[13px] uppercase tracking-[0.22em]" style={{ color: BRASS }}>
              {t.est}
            </p>
            <h1 className="mt-6 text-[clamp(40px,5.6vw,86px)] leading-[1.02] tracking-[-0.01em]" style={serif}>
              {t.h1}
            </h1>
            <p className="mt-7 max-w-[520px] text-[17px] leading-relaxed text-white/70">{t.lead}</p>
            <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-white/15 pt-8 lg:mt-14">
              {t.stats.map(([a, b]) => (
                <div key={b}>
                  <dt className="text-[clamp(36px,4vw,56px)] leading-none" style={{ ...serif, color: BRASS }}>
                    {a}
                  </dt>
                  <dd className="mt-2 text-[13.5px] leading-snug text-white/60">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px]">
            <Pic k="suitStairs" sizes="(max-width: 1024px) 92vw, 40vw" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16302a]/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-[15px] italic text-white/90" style={serif}>
              {lang === 'id' ? '“Kami berbicara dengan bahasa bisnis, bukan hanya bahasa pasal.”' : '“We speak the language of business, not only the language of statutes.”'}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- bidang praktik ---------- */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] uppercase tracking-[0.22em]" style={{ color: BRASS }}>
          {t.areasLabel}
        </p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <ul className="border-t border-[#16302a]/15">
            {t.areas.map(([n, d, items], i) => (
              <li key={n} className="border-b border-[#16302a]/15">
                <button type="button" onClick={() => setArea(i)} aria-expanded={area === i} className="flex w-full items-baseline gap-5 py-6 text-left">
                  <span className="w-8 shrink-0 text-[14px] tabular-nums text-[#16302a]/45">0{i + 1}</span>
                  <span className={`flex-1 text-[clamp(24px,2.6vw,38px)] leading-tight transition-colors ${area === i ? '' : 'text-[#16302a]/55 hover:text-[#16302a]'}`} style={serif}>
                    {n}
                  </span>
                  <Ic n={area === i ? 'minus' : 'plus'} size={20} className="shrink-0" />
                </button>
                <div className={`grid transition-all duration-500 ${area === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="pb-7 pl-[52px]">
                      <p className="max-w-[560px] text-[16px] leading-relaxed text-[#16302a]/75">{d}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {items.map((x) => (
                          <li key={x} className="rounded-full bg-[#16302a]/6 px-3.5 py-1.5 text-[13.5px]">
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative hidden overflow-hidden rounded-[4px] lg:block">
            {(['justice', 'signing', 'teamDesk', 'drafting', 'officeOpen'] as PhotoKey[]).map((k, i) => (
              <div key={k} className={`absolute inset-0 transition-opacity duration-700 ${area === i ? 'opacity-100' : 'opacity-0'}`}>
                <Pic k={k} sizes="36vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- partner ---------- */}
      <section className="bg-[#e4dccb]">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28">
          <p className="text-[13px] uppercase tracking-[0.22em]" style={{ color: BRASS }}>
            {t.partnersLabel}
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[4px] bg-[#16302a]/10">
              {t.partners.map(([, , , k], i) => (
                <div key={k} className={`absolute inset-0 transition-all duration-700 ${pick === i ? 'opacity-100' : 'opacity-0'}`}>
                  <Pic k={k} sizes="(max-width: 1024px) 92vw, 40vw" max={1200} className="object-[50%_20%]" />
                </div>
              ))}
            </div>
            <ul>
              {t.partners.map(([n, role, focus], i) => (
                <li key={n}>
                  <button type="button" onClick={() => setPick(i)} onMouseEnter={() => setPick(i)} aria-pressed={pick === i} className="w-full border-b border-[#16302a]/15 py-6 text-left">
                    <span className={`block text-[clamp(26px,2.8vw,40px)] leading-tight transition-colors ${pick === i ? '' : 'text-[#16302a]/45'}`} style={serif}>
                      {n}
                    </span>
                    <span className="mt-2 flex flex-wrap gap-x-4 text-[15px] text-[#16302a]/65">
                      <span>{role}</span>
                      <span style={{ color: BRASS }}>{focus}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- wawasan ---------- */}
      <section className="mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28">
        <p className="text-[13px] uppercase tracking-[0.22em]" style={{ color: BRASS }}>
          {t.insightsLabel}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {t.insights.map(([tag, title, date, k]) => (
            <a key={title} href="#" className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                <Pic k={k} sizes="(max-width: 768px) 92vw, 30vw" className="transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 flex items-center gap-3 text-[13px] uppercase tracking-[0.14em] text-[#16302a]/55">
                <span style={{ color: BRASS }}>{tag}</span>
                {date}
              </p>
              <h3 className="mt-2 text-[23px] leading-snug group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4" style={serif}>
                {title}
              </h3>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- konsultasi ---------- */}
      <section id="consult" className="text-white" style={{ background: GREEN }}>
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(32px,3.8vw,54px)] leading-[1.08]" style={serif}>
              {t.formTitle}
            </h2>
            <p className="mt-6 flex items-start gap-3 text-[15px] text-white/65">
              <Ic n="lock" size={18} className="mt-0.5 shrink-0" style={{ color: BRASS }} />
              {t.note}
            </p>
            <ul className="mt-12 grid gap-5 border-t border-white/15 pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {t.offices.map(([c, a]) => (
                <li key={c}>
                  <p className="text-[20px]" style={serif}>
                    {c}
                  </p>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/60">{a}</p>
                </li>
              ))}
            </ul>
          </div>
          {sent ? (
            <div className="flex min-h-[360px] flex-col justify-center rounded-[4px] border border-white/15 p-8">
              <Ic n="check" size={32} style={{ color: BRASS }} />
              <p className="mt-5 text-[26px] leading-snug" style={serif}>
                {t.sent}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                [t.company, 'PT Nusantara Agro Lestari'],
                [t.contact, 'Rudi, Head of Legal'],
                [t.phone, '+62 812 0000 0000'],
              ].map(([l, ph], i) => (
                <label key={l} className={i === 0 ? 'sm:col-span-2' : ''}>
                  <span className="text-[13px] uppercase tracking-[0.14em] text-white/55">{l}</span>
                  <input placeholder={ph} className="mt-2 h-12 w-full rounded-[4px] border border-white/20 bg-white/5 px-4 text-[16px] placeholder:text-white/30 focus:border-[#b8925a] focus:outline-none" />
                </label>
              ))}
              <label>
                <span className="text-[13px] uppercase tracking-[0.14em] text-white/55">{t.area}</span>
                <span className="relative mt-2 block">
                  <select className="h-12 w-full appearance-none rounded-[4px] border border-white/20 bg-[#16302a] px-4 text-[16px] focus:border-[#b8925a] focus:outline-none">
                    {t.areas.map(([n]) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                  <Ic n="chevD" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </span>
              </label>
              <button
                type="button"
                onClick={() => setUrgent((u) => !u)}
                aria-pressed={urgent}
                className="flex items-center gap-3 text-left text-[15px] text-white/80 sm:col-span-2"
              >
                <span className={`relative h-6 w-11 rounded-full transition-colors ${urgent ? '' : 'bg-white/20'}`} style={urgent ? { background: BRASS } : undefined}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${urgent ? 'left-[22px]' : 'left-0.5'}`} />
                </span>
                {t.urgent}
              </button>
              <button className="mt-2 h-14 rounded-[4px] text-[16px] font-semibold text-[#16302a] transition-opacity hover:opacity-90 sm:col-span-2" style={{ background: BRASS }}>
                {t.submit}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 pb-28 pt-8 text-[13px] text-[#16302a]/55 sm:flex-row sm:px-10">
        <span>© 2026 Hadiwijaya & Rekan Law Firm</span>
        <span>{lang === 'id' ? 'Bukan nasihat hukum. Konten untuk informasi umum.' : 'Not legal advice. Content for general information.'}</span>
      </footer>
    </div>
  );
}
