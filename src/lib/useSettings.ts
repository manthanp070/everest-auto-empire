import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { SiteSettings } from './types';

const DEFAULTS: SiteSettings = {
  phone: '+91 84010 71371',
  whatsapp: '918401071371',
  address: 'Kalawad Road, Rajkot, Gujarat 360005',
  timings: 'Mon - Sun: 9:00 AM - 8:30 PM',
  instagram: 'https://www.instagram.com/everest_auto_empire',
  hero_title: "Rajkot's Most Trusted Second Hand Car Showroom",
  hero_subtitle:
    'Hand-picked, quality-checked used cars with complete documentation. Exchange, finance and insurance under one roof.',
  about_text: '',
};

export function useSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULTS);

  useEffect(() => {
    supabase
      .from('site_settings')
      .select('key, value')
      .then(({ data }) => {
        if (data) {
          const map: SiteSettings = { ...DEFAULTS };
          for (const row of data) map[row.key] = row.value;
          setSettings(map);
        }
      });
  }, []);

  return settings;
}
