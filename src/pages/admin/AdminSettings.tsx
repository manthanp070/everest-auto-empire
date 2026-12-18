import { useEffect, useState } from 'react';
import { Loader2, Save, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSettings } from '@/lib/useSettings';

const FIELDS: { key: string; label: string; multiline?: boolean }[] = [
  { key: 'phone', label: 'Phone Number' },
  { key: 'whatsapp', label: 'WhatsApp Number (with country code, digits only)' },
  { key: 'address', label: 'Showroom Address' },
  { key: 'timings', label: 'Opening Timings' },
  { key: 'instagram', label: 'Instagram Link' },
  { key: 'hero_title', label: 'Home Page Headline' },
  { key: 'hero_subtitle', label: 'Home Page Sub-headline', multiline: true },
  { key: 'about_text', label: 'About Us Text', multiline: true },
];

export default function AdminSettings() {
  const current = useSettings();
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const init: Record<string, string> = {};
    for (const f of FIELDS) init[f.key] = current[f.key] ?? '';
    setValues(init);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.phone, current.hero_title]);

  async function save() {
    setSaving(true);
    setSaved(false);
    const rows = FIELDS.map((f) => ({ key: f.key, value: values[f.key] ?? '' }));
    const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
    setSaving(false);
    if (!error) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  }

  const inputClass =
    'w-full rounded-lg border border-ink-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold">Site Settings</h1>
      <p className="mt-2 text-sm text-ink-500">
        These details appear across the website — header, footer, contact page and home page.
      </p>

      <div className="mt-8 space-y-5 rounded-2xl border border-ink-100 bg-white p-6">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
              {f.label}
            </label>
            {f.multiline ? (
              <textarea
                rows={3}
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className={inputClass}
              />
            ) : (
              <input
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className={inputClass}
              />
            )}
          </div>
        ))}

        <div className="flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Changes
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-sm text-green-700">
              <CheckCircle className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
