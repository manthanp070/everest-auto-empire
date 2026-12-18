import { useEffect, useState } from 'react';
import { Loader2, Star, Trash2, Plus } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Service, Testimonial } from '@/lib/types';

const ICON_OPTIONS = ['RefreshCw', 'IndianRupee', 'ShieldCheck', 'FileText', 'ClipboardCheck', 'CarFront'];

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [newService, setNewService] = useState({ title: '', description: '', icon: 'Wrench' });
  const [newTestimonial, setNewTestimonial] = useState({ name: '', city: '', comment: '', rating: 5 });

  function load() {
    Promise.all([
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
    ]).then(([s, t]) => {
      if (s.data) setServices(s.data);
      if (t.data) setTestimonials(t.data);
      setLoading(false);
    });
  }

  useEffect(load, []);

  async function updateService(id: string, patch: Partial<Service>) {
    await supabase.from('services').update(patch).eq('id', id);
    load();
  }

  async function deleteService(id: string) {
    if (!window.confirm('Delete this service?')) return;
    await supabase.from('services').delete().eq('id', id);
    load();
  }

  async function addService() {
    if (!newService.title.trim()) return;
    await supabase.from('services').insert({ ...newService, sort_order: services.length + 1 });
    setNewService({ title: '', description: '', icon: 'Wrench' });
    load();
  }

  async function addTestimonial() {
    if (!newTestimonial.name.trim() || !newTestimonial.comment.trim()) return;
    await supabase.from('testimonials').insert({ ...newTestimonial, published: true });
    setNewTestimonial({ name: '', city: '', comment: '', rating: 5 });
    load();
  }

  async function toggleTestimonial(t: Testimonial) {
    await supabase.from('testimonials').update({ published: !t.published }).eq('id', t.id);
    load();
  }

  async function deleteTestimonial(id: string) {
    if (!window.confirm('Delete this review?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    load();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-ink-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Services & Reviews</h1>

      <h2 className="font-display mt-8 text-lg font-semibold">Services</h2>
      <div className="mt-4 space-y-3">
        {services.map((s) => (
          <div key={s.id} className="rounded-2xl border border-ink-100 bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
              <input
                value={s.title}
                onChange={(e) => setServices((prev) => prev.map((p) => (p.id === s.id ? { ...p, title: e.target.value } : p)))}
                onBlur={(e) => updateService(s.id, { title: e.target.value })}
                className={`${inputClass} max-w-[220px] font-medium`}
              />
              <select
                value={s.icon}
                onChange={(e) => updateService(s.id, { icon: e.target.value })}
                className="rounded-lg border border-ink-200 px-2 py-2 text-xs"
              >
                {ICON_OPTIONS.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
              <label className="flex items-center gap-1.5 text-xs text-ink-500">
                <input
                  type="checkbox"
                  checked={s.active}
                  onChange={(e) => updateService(s.id, { active: e.target.checked })}
                  className="h-4 w-4 accent-brand-600"
                />
                Active
              </label>
              <button
                onClick={() => deleteService(s.id)}
                className="ml-auto rounded-lg p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                aria-label="Delete service"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={s.description}
              onChange={(e) => setServices((prev) => prev.map((p) => (p.id === s.id ? { ...p, description: e.target.value } : p)))}
              onBlur={(e) => updateService(s.id, { description: e.target.value })}
              className={`${inputClass} mt-3`}
            />
          </div>
        ))}

        <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50 p-4">
          <p className="text-sm font-semibold">Add a service</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <input
              placeholder="Service name"
              value={newService.title}
              onChange={(e) => setNewService({ ...newService, title: e.target.value })}
              className={`${inputClass} max-w-[220px]`}
            />
            <select
              value={newService.icon}
              onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
              className="rounded-lg border border-ink-200 px-2 py-2 text-xs"
            >
              {ICON_OPTIONS.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
            <button
              onClick={addService}
              className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
          <textarea
            rows={2}
            placeholder="Description"
            value={newService.description}
            onChange={(e) => setNewService({ ...newService, description: e.target.value })}
            className={`${inputClass} mt-3`}
          />
        </div>
      </div>

      <h2 className="font-display mt-10 text-lg font-semibold">Customer Reviews</h2>
      <div className="mt-4 space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-2xl border border-ink-100 bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-medium">
                {t.name} <span className="text-xs text-ink-400">· {t.city}</span>
              </p>
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <label className="flex items-center gap-1.5 text-xs text-ink-500">
                <input
                  type="checkbox"
                  checked={t.published}
                  onChange={() => toggleTestimonial(t)}
                  className="h-4 w-4 accent-brand-600"
                />
                Published
              </label>
              <button
                onClick={() => deleteTestimonial(t.id)}
                className="ml-auto rounded-lg p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                aria-label="Delete review"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-ink-600">"{t.comment}"</p>
          </div>
        ))}

        <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50 p-4">
          <p className="text-sm font-semibold">Add a review</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <input
              placeholder="Customer name"
              value={newTestimonial.name}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
              className={`${inputClass} max-w-[180px]`}
            />
            <input
              placeholder="City"
              value={newTestimonial.city}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, city: e.target.value })}
              className={`${inputClass} max-w-[140px]`}
            />
            <select
              value={newTestimonial.rating}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: Number(e.target.value) })}
              className="rounded-lg border border-ink-200 px-2 py-2 text-xs"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} star{r > 1 ? 's' : ''}
                </option>
              ))}
            </select>
            <button
              onClick={addTestimonial}
              className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
          <textarea
            rows={2}
            placeholder="Review comment"
            value={newTestimonial.comment}
            onChange={(e) => setNewTestimonial({ ...newTestimonial, comment: e.target.value })}
            className={`${inputClass} mt-3`}
          />
        </div>
      </div>
    </div>
  );
}
