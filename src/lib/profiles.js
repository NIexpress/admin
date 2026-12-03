import { supabase } from './supabase';

// After the security migration admins read profiles through admin_profiles
// (no MPIN hashes / OTPs). Before it, only the profiles table exists.
let sourcePromise = null;
export function profilesSource() {
  if (!sourcePromise) {
    sourcePromise = supabase
      .from('admin_profiles')
      .select('id', { head: true, count: 'exact' })
      .then(({ error }) => (error ? 'profiles' : 'admin_profiles'));
  }
  return sourcePromise;
}

// Columns that hold a user reference. Old rows store a profile uuid or a
// '+91…' number, newer rows '91XXXXXXXXXX'; the panel shows the phone.
export const USER_ID_COLUMNS = ['driver_id', 'user_id', 'sender_id', 'traveler_id', 'sender_user_id'];

const digits = (v) => String(v ?? '').replace(/\D/g, '');
export function formatPhone(v) {
  const d = digits(v);
  if (/^91[6-9]\d{9}$/.test(d)) return `+91 ${d.slice(2)}`;
  if (/^0?[6-9]\d{9}$/.test(d)) return `+91 ${d.slice(-10)}`;
  return null;
}

// Map of every id form a user appears under -> '+91 XXXXXXXXXX'.
export async function loadUserPhoneMap() {
  const source = await profilesSource();
  const { data, error } = await supabase
    .from(source)
    .select('id, firebase_uid, phone, phone_number');
  if (error) throw error;
  const map = new Map();
  for (const p of data || []) {
    const phone = formatPhone(p.phone) || formatPhone(p.phone_number) || formatPhone(p.firebase_uid);
    if (!phone) continue;
    map.set(String(p.id), phone);
    if (p.firebase_uid) map.set(String(p.firebase_uid), phone);
  }
  return map;
}

export function resolveUserId(value, map) {
  if (value === null || value === undefined || value === '') return value;
  return map.get(String(value)) || formatPhone(value) || value;
}
