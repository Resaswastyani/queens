/** Halaman berbahasa Inggris: atribut lang di <html> langsung diganti sebelum halaman tampil. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      {children}
    </>
  );
}
