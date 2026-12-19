import {
  Archivo,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  DM_Sans,
  Figtree,
  Fraunces,
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Inter_Tight,
  Manrope,
  Newsreader,
  Nunito,
  Outfit,
  Playfair_Display,
  Space_Grotesk,
  Syne,
  Unbounded,
} from 'next/font/google';

/*
 * Huruf khusus demo portofolio. preload dimatikan: browser hanya mengunduh huruf
 * yang benar-benar dipakai oleh demo yang sedang dibuka.
 */

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], display: 'swap', preload: false, axes: ['wdth', 'opsz'] });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], display: 'swap', preload: false, weight: ['300', '400', '500', '600'], style: ['normal', 'italic'] });
const instrument = Instrument_Serif({ subsets: ['latin'], display: 'swap', preload: false, weight: '400', style: ['normal', 'italic'] });
const interTight = Inter_Tight({ subsets: ['latin'], display: 'swap', preload: false });
const newsreader = Newsreader({ subsets: ['latin'], display: 'swap', preload: false, style: ['normal', 'italic'], axes: ['opsz'] });
const fraunces = Fraunces({ subsets: ['latin'], display: 'swap', preload: false, style: ['normal', 'italic'], axes: ['SOFT', 'opsz'] });
const dmSans = DM_Sans({ subsets: ['latin'], display: 'swap', preload: false });
const playfair = Playfair_Display({ subsets: ['latin'], display: 'swap', preload: false, style: ['normal', 'italic'] });
const figtree = Figtree({ subsets: ['latin'], display: 'swap', preload: false });
const archivo = Archivo({ subsets: ['latin'], display: 'swap', preload: false, axes: ['wdth'] });
const manrope = Manrope({ subsets: ['latin'], display: 'swap', preload: false });
const outfit = Outfit({ subsets: ['latin'], display: 'swap', preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', preload: false });
const unbounded = Unbounded({ subsets: ['latin'], display: 'swap', preload: false });
const nunito = Nunito({ subsets: ['latin'], display: 'swap', preload: false });
const syne = Syne({ subsets: ['latin'], display: 'swap', preload: false });
const geist = Geist({ subsets: ['latin'], display: 'swap', preload: false });
const geistMono = Geist_Mono({ subsets: ['latin'], display: 'swap', preload: false });

/** font-family siap pakai di style={{ fontFamily }} */
export const F = {
  bricolage: bricolage.style.fontFamily,
  cormorant: cormorant.style.fontFamily,
  instrument: instrument.style.fontFamily,
  interTight: interTight.style.fontFamily,
  newsreader: newsreader.style.fontFamily,
  fraunces: fraunces.style.fontFamily,
  dmSans: dmSans.style.fontFamily,
  playfair: playfair.style.fontFamily,
  figtree: figtree.style.fontFamily,
  archivo: archivo.style.fontFamily,
  manrope: manrope.style.fontFamily,
  outfit: outfit.style.fontFamily,
  spaceGrotesk: spaceGrotesk.style.fontFamily,
  unbounded: unbounded.style.fontFamily,
  nunito: nunito.style.fontFamily,
  syne: syne.style.fontFamily,
  geist: geist.style.fontFamily,
  geistMono: geistMono.style.fontFamily,
};
