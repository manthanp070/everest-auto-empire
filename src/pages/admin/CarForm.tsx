import { useCallback, useRef, useState, type FormEvent } from 'react';
import { X, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car } from '@/lib/types';

export type CarDraft = Omit<Car, 'id' | 'created_at'> & { id?: string };

type Props = {
  initial?: Car | null;
  onDone: () => void;
  onCancel: () => void;
};

export default function CarForm({ initial, onDone, onCancel }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<CarDraft>(
    initial ?? {
      title: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      price: 0,
      km_driven: 0,
      fuel: 'Petrol',
      transmission: 'Manual',
      owners: 1,
      color: '',
      registration: 'GJ-03',
      description: '',
      image_urls: [],
      status: 'available',
      featured: false,
    }
  );

  const set = <K extends keyof CarDraft>(key: K, value: CarDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const uploadFiles = useCallback(
    async (files: FileList) => {
      setUploading(true);
      setError('');
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const ext = file.name.split('.').pop() || 'jpg';
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage
          .from('car-images')
          .upload(path, file, { contentType: file.type });
        if (error) {
          setError(`Image upload failed: ${error.message}`);
          setUploading(false);
          return;
        }
        const { data } = supabase.storage.from('car-images').getPublicUrl(path);
        urls.push(data.publicUrl);
      }
      setDraft((d) => ({ ...d, image_urls: [...d.image_urls, ...urls] }));
      setUploading(false);
    },
    []
  );

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    const payload = { ...draft, price: Number(draft.price), year: Number(draft.year) };
    if (draft.id) {
      const { error } = await supabase.from('cars').update(payload).eq('id', draft.id);
      if (error) return setError(error.message);
    } else {
      const { error } = await supabase.from('cars').insert(payload);
      if (error) return setError(error.message);
    }
    onDone();
  }

  const inputClass =
    'w-full rounded-lg border border-ink-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500';

  return (
    <form onSubmit={submit} className="space-y-5 rounded-2xl border border-ink-100 bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">
          {draft.id ? 'Edit Car' : 'Add New Car'}
        </h2>
        <button type="button" onClick={onCancel} className="rounded-lg p-1.5 hover:bg-ink-50">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <label className={labelClass}>Title *</label>
          <input required value={draft.title} onChange={(e) => set('title', e.target.value)} className={inputClass} placeholder="e.g. Maruti Swift VXi" />
        </div>
        <div>
          <label className={labelClass}>Brand *</label>
          <input required value={draft.brand} onChange={(e) => set('brand', e.target.value)} className={inputClass} placeholder="Maruti Suzuki" />
        </div>
        <div>
          <label className={labelClass}>Model</label>
          <input value={draft.model} onChange={(e) => set('model', e.target.value)} className={inputClass} placeholder="Swift" />
        </div>
        <div>
          <label className={labelClass}>Year *</label>
          <input required type="number" value={draft.year} onChange={(e) => set('year', Number(e.target.value))} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Price (₹) *</label>
          <input required type="number" value={draft.price} onChange={(e) => set('price', Number(e.target.value))} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>KM Driven</label>
          <input type="number" value={draft.km_driven} onChange={(e) => set('km_driven', Number(e.target.value))} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Fuel</label>
          <select value={draft.fuel} onChange={(e) => set('fuel', e.target.value)} className={inputClass}>
            {['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'].map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Transmission</label>
          <select value={draft.transmission} onChange={(e) => set('transmission', e.target.value)} className={inputClass}>
            {['Manual', 'Automatic'].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Owners</label>
          <input type="number" min={1} value={draft.owners} onChange={(e) => set('owners', Number(e.target.value))} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input value={draft.color} onChange={(e) => set('color', e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Registration</label>
          <input value={draft.registration} onChange={(e) => set('registration', e.target.value)} className={inputClass} placeholder="GJ-03" />
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select value={draft.status} onChange={(e) => set('status', e.target.value as CarDraft['status'])} className={inputClass}>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea rows={3} value={draft.description} onChange={(e) => set('description', e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Photos</label>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => e.target.files && uploadFiles(e.target.files)}
          className="block w-full text-sm text-ink-500 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-600 hover:file:bg-brand-100"
        />
        {uploading && (
          <p className="mt-2 flex items-center gap-2 text-sm text-ink-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Uploading photos...
          </p>
        )}
        {draft.image_urls.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {draft.image_urls.map((url, i) => (
              <div key={url + i} className="relative">
                <img src={url} alt="" className="h-20 w-28 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => set('image_urls', draft.image_urls.filter((_, j) => j !== i))}
                  className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={draft.featured}
          onChange={(e) => set('featured', e.target.checked)}
          className="h-4 w-4 accent-brand-600"
        />
        Show as Featured on home page
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={uploading}
          className="rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {draft.id ? 'Save Changes' : 'Add Car'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-ink-200 px-6 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
