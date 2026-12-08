import { ADDONS, PLANS, SITE, waLink, type Plan } from '@/lib/site';
import { Reveal } from './Reveal';
import { Icon, PillLink, SectionHead } from './ui';

function planMessage(p: Plan) {
  return `Halo ${SITE.name}, saya tertarik dengan paket ${p.name} (${p.for}) ${p.prefix ? `${p.prefix} ` : ''}Rp ${p.price}. Boleh dijelaskan lebih lanjut?`;
}

function PlanCard({ plan, i }: { plan: Plan; i: number }) {
  const f = plan.featured;
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-[30px] p-7 sm:p-8 ${
          f ? 'bg-forest text-white shadow-[0_40px_80px_-40px_rgba(18,48,31,.7)]' : 'bg-white text-ink'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-bold uppercase tracking-[0.12em]">{plan.name}</h3>
            <p className={`mt-1 text-[14px] ${f ? 'text-white/60' : 'text-muted'}`}>{plan.for}</p>
          </div>
          {f && <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-forest">Rekomendasi</span>}
        </div>

        <div className="mt-8">
          <p className={`h-5 text-[13px] font-semibold ${f ? 'text-lime' : 'text-leaf'}`}>{plan.prefix ?? ''}</p>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className={`text-[16px] font-semibold ${f ? 'text-white/70' : 'text-ink-2'}`}>Rp</span>
            <span className="tabular text-[clamp(38px,3.4vw,46px)] font-semibold leading-none tracking-[-0.045em]">{plan.price}</span>
          </p>
          <div className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] ${f ? 'text-white/60' : 'text-muted'}`}>
            <span>{plan.unit}</span>
            <span className="flex items-center gap-1.5">
              <Icon name="clock" size={14} />
              {plan.time}
            </span>
          </div>
        </div>

        <PillLink href={waLink(planMessage(plan))} external tone={f ? 'lime' : 'dark'} className="mt-7 w-full justify-between">
          Pilih paket {plan.name}
        </PillLink>

        <ul className={`mt-8 space-y-3.5 border-t pt-7 text-[14.5px] ${f ? 'border-white/10' : 'border-line'}`}>
          {plan.items.map((it) => (
            <li key={it} className="flex gap-3">
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${f ? 'bg-lime text-forest' : 'bg-cream text-forest'}`}>
                <Icon name="check" size={12} stroke={2.8} />
              </span>
              <span className={f ? 'text-white/85' : 'text-ink-2'}>{it}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export function Pricing() {
  return (
    <section id="harga" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Harga"
          title="Paket jelas,"
          accent="tanpa biaya tersembunyi."
          text="Pilih paket yang paling dekat dengan kebutuhan Anda. Fitur dan harga bisa disesuaikan setelah konsultasi gratis."
        />

        <div className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} i={i} />
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="relative overflow-hidden rounded-[30px] bg-lime p-7 text-forest sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/25 blur-2xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
              <div>
                <p className="flex items-center gap-2 text-[15px] font-bold uppercase tracking-[0.12em]">
                  Custom
                  <span className="rounded-full bg-forest px-3 py-1 text-[11px] tracking-[0.1em] text-lime">Website atau aplikasi</span>
                </p>
                <h3 className="mt-4 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.08] tracking-[-0.035em]">
                  Kebutuhan Anda di luar paket? Kami buatkan yang <span className="serif font-normal">benar benar custom.</span>
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-forest/75">
                  Website multi halaman, portal member, sampai aplikasi dengan alur kerja unik. Fitur, desain, dan timeline disusun khusus setelah konsultasi, dan harga mengikuti ruang lingkup yang disepakati.
                </p>
              </div>
              <div>
                <ul className="grid grid-cols-2 gap-2 text-[14px] font-semibold">
                  {['Website custom', 'Aplikasi web', 'Integrasi API dan sistem lama', 'Versi Android', 'Portal pelanggan atau member', 'Fitur sesuai alur kerja'].map((t) => (
                    <li key={t} className="flex items-start gap-2 rounded-[16px] bg-white/45 px-3.5 py-3">
                      <Icon name="check" size={16} stroke={2.6} className="mt-0.5 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
                <PillLink
                  href={waLink(`Halo ${SITE.name}, saya butuh website atau aplikasi custom. Boleh konsultasi kebutuhannya?`)}
                  external
                  tone="dark"
                  className="mt-5 w-full justify-between"
                >
                  Diskusikan kebutuhan custom
                </PillLink>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4">
          <div className="rounded-[30px] bg-cream p-7 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-[22px] font-semibold tracking-[-0.03em]">Layanan tambahan</h3>
              <p className="text-[14px] text-muted">Bisa ditambahkan ke paket mana pun</p>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ADDONS.map((a) => (
                <div key={a.name} className="rounded-[22px] bg-white p-5">
                  <p className="flex items-center gap-2 text-[15px] font-semibold">
                    <Icon name="plus" size={16} stroke={2.2} className="text-leaf" />
                    {a.name}
                  </p>
                  <p className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-forest">{a.price}</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
