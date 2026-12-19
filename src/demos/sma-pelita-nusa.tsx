'use client';

import { useState } from 'react';
import { useLang } from '@/components/portfolio/i18n';
import { Face, Ic, Pic, type PhotoKey } from '@/components/portfolio/kit';
import { Badge, Bars, Btn, Card, DataTable, Kpi, Progress, SysShell, Toast, useToast, type Theme } from '@/components/portfolio/system-kit';

/* Demo: sistem informasi akademik SMA. Nama sekolah, guru, siswa, dan nilai ilustrasi. */

const T: Theme = { accent: '#4f3cc9', side: '#1d1648', sideInk: '#ece9ff', bg: '#f4f3fa' };

type Att = 'H' | 'S' | 'I' | 'A';
type Student = { nis: string; n: string; k: PhotoKey; uh: number; uts: number; tugas: number; att: Att };

const STUDENTS: Student[] = [
  { nis: '24.0112', n: 'Andi Wirawan', k: 'pAndi', uh: 86, uts: 82, tugas: 90, att: 'H' },
  { nis: '24.0113', n: 'Ayu Lestari', k: 'pAyu', uh: 92, uts: 88, tugas: 95, att: 'H' },
  { nis: '24.0114', n: 'Citra Maharani', k: 'pCitra', uh: 78, uts: 74, tugas: 85, att: 'S' },
  { nis: '24.0115', n: 'Dimas Saputra', k: 'pDimas', uh: 69, uts: 71, tugas: 72, att: 'H' },
  { nis: '24.0116', n: 'Indah Permata', k: 'pIndah', uh: 88, uts: 90, tugas: 92, att: 'H' },
  { nis: '24.0117', n: 'Raka Aditya', k: 'pRaka', uh: 74, uts: 66, tugas: 80, att: 'I' },
  { nis: '24.0118', n: 'Putri Anjani', k: 'pPutri', uh: 95, uts: 93, tugas: 97, att: 'H' },
  { nis: '24.0119', n: 'Fajar Ramadhan', k: 'pFajar', uh: 81, uts: 79, tugas: 84, att: 'H' },
];

const C = {
  id: {
    nav: ['Beranda', 'Jadwal', 'Presensi', 'Nilai & rapor', 'Tugas', 'Pengumuman', 'Pengaturan'],
    titles: ['Halo, Bu Nadia', 'Jadwal minggu ini', 'Presensi XI IPA 2', 'Nilai Matematika · XI IPA 2'],
    sub: 'Semester ganjil 2026/2027 · Minggu ke-16',
    search: 'Cari siswa, kelas, atau mapel',
    kpi: ['Kehadiran hari ini', 'Tugas belum dinilai', 'Rata-rata kelas', 'Siswa perlu remedial'],
    now: 'Sedang berlangsung',
    next: 'Berikutnya',
    room: 'Ruang',
    students: 'siswa',
    start: 'Mulai presensi',
    weekly: 'Kehadiran 6 minggu terakhir',
    announce: 'Pengumuman',
    ann: [
      ['Penilaian Akhir Semester dimulai 4 Januari', 'Kurikulum · 2 jam lalu', 'cal'],
      ['Batas input nilai rapor: 18 Januari', 'Wakasek · kemarin', 'alert'],
      ['Class meeting dan pentas seni 23 Desember', 'OSIS · 2 hari lalu', 'sparkle'],
    ],
    days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
    att: { H: 'Hadir', S: 'Sakit', I: 'Izin', A: 'Alpa' },
    saveAtt: 'Simpan presensi',
    savedAtt: 'Presensi tersimpan, notifikasi dikirim ke orang tua siswa yang tidak hadir',
    allPresent: 'Tandai semua hadir',
    cols: ['Siswa', 'UH', 'UTS', 'Tugas', 'Nilai akhir', 'Predikat'],
    weights: 'Bobot: UH 40% · UTS 30% · Tugas 30% · KKM 75',
    publish: 'Kirim ke rapor',
    published: 'Nilai dikirim ke e-rapor',
    remed: 'Remedial',
    dist: 'Sebaran nilai akhir',
  },
  en: {
    nav: ['Home', 'Timetable', 'Attendance', 'Grades & reports', 'Assignments', 'Announcements', 'Settings'],
    titles: ['Hello, Ms Nadia', 'This week’s timetable', 'Attendance · XI Science 2', 'Maths grades · XI Science 2'],
    sub: 'Odd semester 2026/2027 · Week 16',
    search: 'Search students, classes, or subjects',
    kpi: ['Attendance today', 'Assignments to mark', 'Class average', 'Students needing remedial'],
    now: 'Happening now',
    next: 'Next',
    room: 'Room',
    students: 'students',
    start: 'Take attendance',
    weekly: 'Attendance over the last 6 weeks',
    announce: 'Announcements',
    ann: [
      ['End-of-semester exams start 4 January', 'Curriculum · 2 hours ago', 'cal'],
      ['Report grade deadline: 18 January', 'Vice principal · yesterday', 'alert'],
      ['Class meeting and arts show on 23 December', 'Student council · 2 days ago', 'sparkle'],
    ],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    att: { H: 'Present', S: 'Sick', I: 'Excused', A: 'Absent' },
    saveAtt: 'Save attendance',
    savedAtt: 'Attendance saved, parents of absent students notified',
    allPresent: 'Mark all present',
    cols: ['Student', 'Quiz', 'Midterm', 'Tasks', 'Final', 'Grade'],
    weights: 'Weights: Quiz 40% · Midterm 30% · Tasks 30% · Pass mark 75',
    publish: 'Send to report card',
    published: 'Grades sent to the e-report card',
    remed: 'Remedial',
    dist: 'Final grade distribution',
  },
};

const SUBJ = [
  { id: 'Matematika', en: 'Mathematics', c: '#4f3cc9' },
  { id: 'Fisika', en: 'Physics', c: '#0ea5e9' },
  { id: 'B. Inggris', en: 'English', c: '#f59e0b' },
  { id: 'Kimia', en: 'Chemistry', c: '#10b981' },
  { id: 'Sejarah', en: 'History', c: '#e11d48' },
];
// [hari, jam mulai (index), durasi, mapel, kelas]
const SCHED: [number, number, number, number, string][] = [
  [0, 0, 2, 0, 'XI IPA 2'], [0, 3, 2, 0, 'XI IPA 1'], [1, 1, 2, 0, 'X-3'], [1, 4, 2, 0, 'XI IPA 2'],
  [2, 0, 2, 0, 'XI IPA 3'], [2, 3, 1, 0, 'X-1'], [3, 2, 2, 0, 'XI IPA 1'], [4, 0, 2, 0, 'X-3'], [4, 3, 2, 0, 'XI IPA 3'],
];
const HOURS = ['07.00', '07.45', '08.30', '09.30', '10.15', '11.00'];

const fin = (s: Student) => Math.round(s.uh * 0.4 + s.uts * 0.3 + s.tugas * 0.3);
const grade = (n: number) => (n >= 90 ? 'A' : n >= 82 ? 'B+' : n >= 75 ? 'B' : 'C');

export default function SmaPelitaNusa() {
  const { lang } = useLang();
  const t = C[lang];
  const [view, setView] = useState('home');
  const [att, setAtt] = useState<Record<string, Att>>(Object.fromEntries(STUDENTS.map((s) => [s.nis, s.att])));
  const [scores, setScores] = useState(STUDENTS);
  const [toast, setToast] = useToast(2600);
  const views = ['home', 'sched', 'att', 'grades'];
  const vi = Math.max(0, views.indexOf(view));
  const present = Object.values(att).filter((a) => a === 'H').length;
  const avg = Math.round(scores.reduce((s, x) => s + fin(x), 0) / scores.length);

  return (
    <>
      <SysShell
        brand="SMA Pelita Nusa"
        brandIcon="cap"
        theme={T}
        nav={t.nav.map((label, i) => ({ id: views[i] ?? `x${i}`, label, icon: ['home', 'cal', 'check', 'chart', 'file', 'bell', 'gear'][i], badge: i === 4 ? 12 : undefined }))}
        active={view}
        onNav={(id) => views.includes(id) && setView(id)}
        user={{ name: 'Nadia Safitri, S.Pd.', role: lang === 'id' ? 'Guru Matematika · Wali XI IPA 2' : 'Maths teacher · XI Science 2 form tutor', face: 'pNadia' }}
        title={t.titles[vi]}
        subtitle={t.sub}
        search={t.search}
        actions={
          view === 'grades' ? (
            <Btn accent={T.accent} primary icon="upload" onClick={() => setToast(t.published)}>
              {t.publish}
            </Btn>
          ) : view === 'att' ? (
            <Btn accent={T.accent} primary icon="check" onClick={() => setToast(t.savedAtt)}>
              {t.saveAtt}
            </Btn>
          ) : undefined
        }
      >
        {view === 'home' && (
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              <Kpi label={t.kpi[0]} value="96,4%" delta="1,2%" icon="users" accent={T.accent} />
              <Kpi label={t.kpi[1]} value="12" icon="file" accent="#f59e0b" note={lang === 'id' ? '3 kelas' : '3 classes'} />
              <Kpi label={t.kpi[2]} value={String(avg)} delta="2,8" icon="chart" accent="#0ea5e9" />
              <Kpi label={t.kpi[3]} value="4" delta="2" up icon="alert" accent="#e11d48" note={lang === 'id' ? 'turun dari 6' : 'down from 6'} />
            </div>
            <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
              <Card pad={false} className="overflow-hidden">
                <div className="grid sm:grid-cols-[1fr_1.1fr]">
                  <div className="relative min-h-[220px]">
                    <Pic k="classActive" sizes="(max-width: 640px) 92vw, 30vw" />
                    <span className="absolute left-4 top-4">
                      <Badge tone="green">
                        <span className="demo-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" /> {t.now}
                      </Badge>
                    </span>
                  </div>
                  <div className="flex flex-col p-5">
                    <p className="text-[13px] text-black/50">07.00 – 08.30</p>
                    <p className="mt-1 text-[24px] font-bold tracking-[-0.02em]">{lang === 'id' ? 'Matematika Peminatan' : 'Advanced Mathematics'}</p>
                    <p className="mt-1 text-[14px] text-black/60">XI IPA 2 · {t.room} 204 · 32 {t.students}</p>
                    <p className="mt-3 rounded-xl bg-[#4f3cc9]/8 p-3 text-[13.5px]" style={{ color: T.accent }}>
                      {lang === 'id' ? 'Materi: Turunan fungsi trigonometri, latihan soal 3.2' : 'Topic: Derivatives of trigonometric functions, exercise 3.2'}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <div className="flex -space-x-2">
                        {STUDENTS.slice(0, 5).map((s) => (
                          <Face key={s.nis} k={s.k} size={30} className="ring-2 ring-white" />
                        ))}
                        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-black/5 text-[11px] font-bold ring-2 ring-white">+27</span>
                      </div>
                      <button type="button" onClick={() => setView('att')} className="rounded-xl px-4 py-2 text-[13.5px] font-semibold text-white" style={{ background: T.accent }}>
                        {t.start}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
              <Card title={t.announce}>
                <ul className="grid gap-3">
                  {t.ann.map(([a, b, ic]) => (
                    <li key={a} className="flex gap-3 rounded-xl p-2 hover:bg-black/[0.02]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#4f3cc9]/10" style={{ color: T.accent }}>
                        <Ic n={ic} size={18} />
                      </span>
                      <span>
                        <span className="block text-[14.5px] font-semibold leading-snug">{a}</span>
                        <span className="text-[12.5px] text-black/45">{b}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="grid gap-4 xl:grid-cols-[1fr_1.25fr]">
              <Card title={t.weekly}>
                <Bars data={[94, 96, 93, 97, 95, 96.4]} labels={['M11', 'M12', 'M13', 'M14', 'M15', 'M16']} color={T.accent} highlight={5} h={170} fmt={(n) => `${n}%`} />
              </Card>
              <Card title={t.next}>
                <ul className="divide-y divide-black/[0.05]">
                  {[
                    ['08.30', 'XI IPA 1', '201'],
                    ['10.15', 'X-3', '105'],
                    ['13.00', lang === 'id' ? 'Rapat MGMP' : 'Subject team meeting', lang === 'id' ? 'Ruang guru' : 'Staff room'],
                  ].map(([h, c, r]) => (
                    <li key={h} className="flex items-center gap-4 py-3">
                      <span className="w-14 text-[14px] font-bold tabular-nums">{h}</span>
                      <span className="h-9 w-1 rounded-full" style={{ background: T.accent }} />
                      <span className="flex-1">
                        <span className="block text-[14.5px] font-semibold">{c}</span>
                        <span className="text-[12.5px] text-black/50">
                          {t.room} {r}
                        </span>
                      </span>
                      <Ic n="chevR" size={16} className="text-black/30" />
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        )}

        {view === 'sched' && (
          <Card pad={false}>
            <div className="overflow-x-auto">
              <div className="grid min-w-[720px] grid-cols-[64px_repeat(5,1fr)]">
                <div />
                {t.days.map((d, i) => (
                  <div key={d} className={`border-b border-black/[0.06] px-3 py-3 text-[13px] font-semibold ${i === 0 ? '' : 'text-black/55'}`} style={i === 0 ? { color: T.accent } : undefined}>
                    {d} <span className="font-normal text-black/40">{21 + i}/12</span>
                  </div>
                ))}
                {HOURS.map((h, hi) => (
                  <div key={h} className="contents">
                    <div className="border-b border-black/[0.05] px-3 py-2 text-[12px] tabular-nums text-black/40" style={{ height: 64 }}>
                      {h}
                    </div>
                    {t.days.map((_, di) => {
                      const s = SCHED.find(([d, start]) => d === di && start === hi);
                      const covered = SCHED.some(([d, start, dur]) => d === di && hi > start && hi < start + dur);
                      if (covered) return null;
                      return (
                        <div key={di} className="relative border-b border-l border-black/[0.05] p-1" style={s ? { gridRow: `span ${s[2]}` } : undefined}>
                          {s && (
                            <div className="h-full rounded-xl p-2.5 text-white" style={{ background: s[4] === 'XI IPA 2' ? T.accent : '#8b7fe0' }}>
                              <p className="text-[13px] font-bold">{s[4]}</p>
                              <p className="text-[12px] opacity-80">{SUBJ[s[3]][lang]}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {view === 'att' && (
          <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
            <Card pad={false}>
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-2 pt-5">
                <p className="text-[14px] text-black/55">
                  <span className="text-[22px] font-bold text-black">{present}</span>/{STUDENTS.length} {t.att.H.toLowerCase()}
                </p>
                <button type="button" onClick={() => setAtt(Object.fromEntries(STUDENTS.map((s) => [s.nis, 'H'])))} className="text-[13.5px] font-semibold" style={{ color: T.accent }}>
                  {t.allPresent}
                </button>
              </div>
              <ul className="divide-y divide-black/[0.05]">
                {STUDENTS.map((s, i) => (
                  <li key={s.nis} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <span className="w-5 text-[12px] text-black/40">{i + 1}</span>
                    <Face k={s.k} size={38} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14.5px] font-semibold">{s.n}</span>
                      <span className="text-[12px] text-black/45">NIS {s.nis}</span>
                    </span>
                    <div className="flex gap-1">
                      {(['H', 'S', 'I', 'A'] as Att[]).map((a) => {
                        const on = att[s.nis] === a;
                        const col = { H: '#16a34a', S: '#0ea5e9', I: '#f59e0b', A: '#e11d48' }[a];
                        return (
                          <button
                            key={a}
                            type="button"
                            title={t.att[a]}
                            onClick={() => setAtt((x) => ({ ...x, [s.nis]: a }))}
                            aria-pressed={on}
                            className={`h-9 w-9 rounded-lg text-[13px] font-bold transition-colors ${on ? 'text-white' : 'bg-black/[0.04] text-black/45 hover:bg-black/[0.08]'}`}
                            style={on ? { background: col } : undefined}
                          >
                            {a}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
            <div className="grid content-start gap-4">
              {(['H', 'S', 'I', 'A'] as Att[]).map((a) => {
                const n = Object.values(att).filter((x) => x === a).length;
                return (
                  <div key={a} className="flex items-center gap-4 rounded-[20px] bg-white p-4 shadow-sm">
                    <span className="text-[28px] font-bold tabular-nums">{n}</span>
                    <span className="flex-1 text-[14px] text-black/60">{t.att[a]}</span>
                    <span className="w-20">
                      <Progress value={(n / STUDENTS.length) * 100} color={{ H: '#16a34a', S: '#0ea5e9', I: '#f59e0b', A: '#e11d48' }[a]} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === 'grades' && (
          <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
            <Card pad={false}>
              <p className="px-5 pb-2 pt-5 text-[13px] text-black/50">{t.weights}</p>
              <DataTable
                rows={scores}
                keyOf={(s) => s.nis}
                title={(s) => (
                  <span className="flex items-center gap-3">
                    <Face k={s.k} size={34} />
                    <span className="font-semibold">{s.n}</span>
                  </span>
                )}
                cols={[
                  {
                    h: t.cols[0],
                    hideSm: true,
                    r: (s) => (
                      <span className="flex items-center gap-3">
                        <Face k={s.k} size={34} />
                        <span>
                          <span className="block font-semibold">{s.n}</span>
                          <span className="text-[12px] text-black/45">{s.nis}</span>
                        </span>
                      </span>
                    ),
                  },
                  ...(['uh', 'uts', 'tugas'] as const).map((f, i) => ({
                    h: t.cols[i + 1],
                    r: (s: Student) => (
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={s[f]}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => {
                          const v = Math.max(0, Math.min(100, Number(e.target.value)));
                          setScores((x) => x.map((y) => (y.nis === s.nis ? { ...y, [f]: v } : y)));
                        }}
                        className="h-9 w-16 rounded-lg border border-black/10 bg-white text-center font-semibold tabular-nums focus:border-[#4f3cc9] focus:outline-none"
                      />
                    ),
                  })),
                  {
                    h: t.cols[4],
                    r: (s) => {
                      const f = fin(s);
                      return <span className={`text-[16px] font-bold tabular-nums ${f < 75 ? 'text-rose-600' : ''}`}>{f}</span>;
                    },
                  },
                  { h: t.cols[5], r: (s) => (fin(s) < 75 ? <Badge tone="red">{t.remed}</Badge> : <Badge tone={grade(fin(s)) === 'A' ? 'green' : 'violet'}>{grade(fin(s))}</Badge>) },
                ]}
              />
            </Card>
            <Card title={t.dist} className="self-start">
              <Bars
                data={['A', 'B+', 'B', 'C'].map((g) => scores.filter((s) => grade(fin(s)) === g).length || 0.08)}
                labels={['A', 'B+', 'B', 'C']}
                color={T.accent}
                h={160}
                fmt={(n) => String(Math.round(n))}
              />
              <div className="mt-5 rounded-xl bg-black/[0.03] p-4">
                <p className="text-[13px] text-black/50">{t.kpi[2]}</p>
                <p className="text-[32px] font-bold tabular-nums">{avg}</p>
              </div>
            </Card>
          </div>
        )}
      </SysShell>
      <Toast show={!!toast} accent={T.accent}>
        {toast}
      </Toast>
    </>
  );
}
