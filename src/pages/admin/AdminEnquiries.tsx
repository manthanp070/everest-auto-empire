import { useEffect, useState } from 'react';
import { Loader2, Phone, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Enquiry } from '@/lib/types';

const STATUS_OPTIONS = ['new', 'contacted', 'closed'] as const;

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    supabase
      .from('enquiries')
      .select('*, cars(title)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setEnquiries(data as unknown as Enquiry[]);
        setLoading(false);
      });
  }

  useEffect(load, []);

  async function setStatus(e: Enquiry, status: Enquiry['status']) {
    await supabase.from('enquiries').update({ status }).eq('id', e.id);
    load();
  }

  async function remove(e: Enquiry) {
    if (!window.confirm(`Delete enquiry from ${e.name}?`)) return;
    await supabase.from('enquiries').delete().eq('id', e.id);
    load();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Enquiries ({enquiries.length})</h1>

      {enquiries.length === 0 ? (
        <p className="mt-4 text-sm text-ink-500">No enquiries yet.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {enquiries.map((e) => {
            const carTitle = (e as unknown as { cars?: { title?: string } }).cars?.title;
            return (
              <div key={e.id} className="rounded-2xl border border-ink-100 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-semibold">
                      {e.name}
                      {carTitle && (
                        <span className="ml-2 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600">
                          {carTitle}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-ink-500">
                      {e.phone}
                      {e.email && ` · ${e.email}`} ·{' '}
                      {new Date(e.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    {e.message && <p className="mt-2 text-sm text-ink-700">{e.message}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={e.status}
                      onChange={(ev) => setStatus(e, ev.target.value as Enquiry['status'])}
                      className="rounded-lg border border-ink-200 px-2.5 py-1.5 text-xs font-medium focus:border-brand-500 focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <a
                      href={`tel:${e.phone}`}
                      className="rounded-lg p-2 text-ink-500 hover:bg-brand-50 hover:text-brand-600"
                      aria-label="Call customer"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <button
                      onClick={() => remove(e)}
                      className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
