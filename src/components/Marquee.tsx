const TECH = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'Figma', 'Vercel', 'Midtrans', 'WhatsApp API'];

function Spark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-leaf sm:h-6 sm:w-6" fill="currentColor" aria-hidden="true">
      <path d="M12 2c.6 4.8 2.2 7.4 10 10-7.8 2.6-9.4 5.2-10 10-.6-4.8-2.2-7.4-10-10 7.8-2.6 9.4-5.2 10-10z" />
    </svg>
  );
}

export function Marquee({ lang = 'id' }: { lang?: 'id' | 'en' }) {
  const row = [...TECH, ...TECH];
  return (
    <section aria-label={lang === 'en' ? 'Technology we use' : 'Teknologi yang kami gunakan'} className="relative overflow-hidden border-y border-line bg-paper py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-32" />
      <div className="marquee flex w-max items-center gap-8 sm:gap-12">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap text-[22px] font-semibold tracking-[-0.03em] text-ink/80 sm:gap-12 sm:text-[30px]">
            {t}
            <Spark />
          </span>
        ))}
      </div>
    </section>
  );
}
