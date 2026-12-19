import type { ComponentType } from 'react';
import ArunikaVillas from './arunika-villas';
import AtelierNara from './atelier-nara';
import Bersihin from './bersihin';
import DapurRasa from './dapur-rasa';
import GerakFitness from './gerak-fitness';
import GriyaAsri from './griya-asri';
import HadiwijayaRekan from './hadiwijaya-rekan';
import KalangSupply from './kalang-supply';
import KoperasiTunasMakmur from './koperasi-tunas-makmur';
import KopiLereng from './kopi-lereng';
import LajurExpress from './lajur-express';
import LumbungLogistik from './lumbung-logistik';
import Medira from './medira';
import Pangkas from './pangkas';
import PilarKonstruksi from './pilar-konstruksi';
import RsKenanga from './rs-kenanga';
import SenyumDental from './senyum-dental';
import SmaPelitaNusa from './sma-pelita-nusa';
import SvarnaSpa from './svarna-spa';
import Tabung from './tabung';

/** Komponen demo untuk setiap slug portofolio. */
export const DEMOS: Record<string, ComponentType> = {
  'kopi-lereng': KopiLereng,
  'svarna-spa': SvarnaSpa,
  'arunika-villas': ArunikaVillas,
  'atelier-nara': AtelierNara,
  'senyum-dental': SenyumDental,
  'hadiwijaya-rekan': HadiwijayaRekan,
  'griya-asri': GriyaAsri,
  'kalang-supply': KalangSupply,
  'koperasi-tunas-makmur': KoperasiTunasMakmur,
  'lajur-express': LajurExpress,
  'lumbung-logistik': LumbungLogistik,
  'pilar-konstruksi': PilarKonstruksi,
  'rs-kenanga': RsKenanga,
  'sma-pelita-nusa': SmaPelitaNusa,
  'bersihin': Bersihin,
  'dapur-rasa': DapurRasa,
  'gerak-fitness': GerakFitness,
  'medira': Medira,
  'pangkas': Pangkas,
  'tabung': Tabung,
};
