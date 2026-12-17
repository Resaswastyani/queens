import { ADDONS, PLANS, SITE, waLink, type Plan } from '@/lib/site';
import { Reveal } from './Reveal';
import { Icon, PillLink, SectionHead } from './ui';

function planMessage(p: Plan) {
  return `Halo ${SITE.name}, saya tertarik dengan paket ${p.name} (${p.for}) ${p.prefix ? `${p.prefix} ` : ''}Rp ${p.price}. Boleh dijelaskan lebih lanjut?`;
}

const GUARANTEES = ['Gratis domain dan hosting 1 tahun', 'Harga tertulis di penawaran', 'Konsultasi gratis tanpa komitmen'];

export function PlanCard({ plan, i = 0 }: { plan: Plan; i?: number }) {
  const f = plan.featured;
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <article
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl border ${
          f ? 'border-forest bg-forest text-white shadow-[0_30px_60px_-30px_rgba(18,48,31,.6)]' : 'border-line bg-white text-ink'
        }`}
      >
        <p
          className={`flex h-9 items-center justify-center text-[12.5px] font-semibold uppercase tracking-[0.08em] ${
            f ? 'bg-lime text-forest' : 'text-transparent max-xl:hidden'
          }`}
          aria-hidden={!f}
        >
          {f ? 'Paling populer' : '.'}
        </p>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-[20px] font-bold tracking-[-0.015em]">{plan.name}</h3>
          <p className={`mt-1 text-[15px] ${f ? 'text-white/70' : 'text-muted'}`}>{plan.for}</p>

          <div className="mt-6">
            <p className={`h-5 text-[13.5px] font-semibold ${f ? 'text-lime' : 'text-leaf-ink'}`}>{plan.prefix ?? ''}</p>
            <p className="mt-1 flex items-baseline gap-1.5">
              <span className={`text-[16px] font-semibold ${f ? 'text-white/75' : 'text-ink-2'}`}>Rp</span>
              <span className="tabular text-[clamp(34px,3.2vw,42px)] font-bold leading-none tracking-[-0.03em]">{plan.price}</span>
            </p>
            <div className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] ${f ? 'text-white/70' : 'text-muted'}`}>
              <span>{plan.unit}</span>
              <span className="flex items-center gap-1.5">
                <Icon name="clock" size={15} />
                {plan.time}
              </span>
            </div>
          </div>

          <PillLink href={waLink(planMessage(plan))} external tone={f ? 'lime' : 'dark'} className="mt-6 w-full justify-between">
            Pilih paket {plan.name}
          </PillLink>

          <ul className={`mt-7 space-y-3 border-t pt-6 text-[15px] ${f ? 'border-white/15' : 'border-line'}`}>
            {plan.items.map((it) => (
              <li key={it} className="flex gap-3">
                <Icon name="check" size={18} stroke={2.4} className={`mt-[2px] shrink-0 ${f ? 'text-lime' : 'text-leaf-ink'}`} />
                <span className={f ? 'text-white/90' : 'text-ink-2'}>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export function Pricing() {
  return (
    <section id="harga" className="section bg-paper">
      <div className="container-x">
        <SectionHead
          center
          label="Harga jasa pembuatan website"
          title={
            <>
              Paket jelas, <span className="hl">tanpa biaya tersembunyi</span>
            </>
          }
          text="Pilih paket yang paling dekat dengan kebutuhan Anda. Fitur dan harga bisa disesuaikan setelah konsultasi gratis."
        />
        <ul className="mt-7 flex flex-col items-center gap-2 text-[14.5px] text-ink-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7">
          {GUARANTEES.map((g) => (
            <li key={g} className="flex items-center gap-2">
              <Icon name="check" size={16} stroke={2.4} className="text-leaf-ink" />
              {g}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, i) => (
            <PlanCard key={p.id} plan={p} i={i} />
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="grid gap-8 rounded-2xl border border-forest/10 bg-lime p-6 text-forest sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14 lg:p-10">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-[14px] font-bold uppercase tracking-[0.08em]">
                Custom
                <span className="rounded-md bg-forest px-2 py-0.5 text-[12px] normal-case tracking-normal text-lime">Website atau aplikasi</span>
              </p>
              <h3 className="mt-4 text-[clamp(24px,2.6vw,32px)] font-bold leading-[1.15] tracking-[-0.025em]">
                Kebutuhan Anda di luar paket? Kami buatkan yang benar benar custom.
              </h3>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-forest/80">
                Website multi halaman, portal member, sampai aplikasi dengan alur kerja unik. Fitur, desain, dan timeline disusun khusus setelah
                konsultasi, dan harga mengikuti ruang lingkup yang disepakati.
              </p>
            </div>
            <div>
              <ul className="grid gap-2 text-[14.5px] font-semibold sm:grid-cols-2">
                {['Website custom', 'Aplikasi web', 'Integrasi API dan sistem lama', 'Versi Android', 'Portal pelanggan atau member', 'Fitur sesuai alur kerja'].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-2 rounded-lg bg-white/50 px-3.5 py-3">
                      <Icon name="check" size={16} stroke={2.6} className="mt-0.5 shrink-0" />
                      {t}
                    </li>
                  ),
                )}
              </ul>
              <PillLink
                href={waLink(`Halo ${SITE.name}, saya butuh website atau aplikasi custom. Boleh konsultasi kebutuhannya?`)}
                external
                tone="dark"
                className="mt-4 w-full justify-between"
              >
                Diskusikan kebutuhan custom
              </PillLink>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-[22px] font-bold tracking-[-0.02em]">Layanan tambahan</h3>
              <p className="text-[15px] text-muted">Bisa ditambahkan ke paket mana pun</p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ADDONS.map((a) => (
                <div key={a.name} className="rounded-xl bg-cream p-5">
                  <p className="flex items-center gap-2 text-[15px] font-semibold">
                    <Icon name="plus" size={16} stroke={2.2} className="text-leaf-ink" />
                    {a.name}
                  </p>
                  <p className="mt-2 text-[18px] font-bold tracking-[-0.01em] text-forest">{a.price}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
