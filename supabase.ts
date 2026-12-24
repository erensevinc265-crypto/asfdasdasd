import { createClient } from '@supabase/supabase-js';

const env = import.meta.env;

export const supabase = createClient(
  env.VITE_SUPABASE_URL ?? import.meta.env.SUPABASE_URL,
  env.VITE_SUPABASE_ANON_KEY ?? import.meta.env.SUPABASE_ANON_KEY,
);

export interface Concert {
  id: number;
  title: string;
  date: string;
  time: string;
  hall: string;
  conductor: string;
  soloist: string | null;
  program: string[];
  description: string;
  image_url: string;
  price_normal: number;
  price_student: number;
  sort_order: number;
}

export interface OrchestraSection {
  id: number;
  name: string;
  sort_order: number;
  members: string[];
}

export interface Announcement {
  id: number;
  title: string;
  body: string;
  date: string;
  tag: string;
}

const MONTHS_TR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

const WEEKDAYS_TR = [
  'Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi',
];

export function formatDateLong(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS_TR[d.getMonth()]} ${d.getFullYear()}, ${WEEKDAYS_TR[d.getDay()]}`;
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
}

export function monthKey(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(key: string): string {
  const [y, m] = key.split('-');
  return `${MONTHS_TR[Number(m) - 1]} ${y}`;
}
