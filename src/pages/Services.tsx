import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  IndianRupee,
  FileText,
  ClipboardCheck,
  RefreshCw,
  CarFront,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Service } from '@/lib/types';
import { useSettings } from '@/lib/useSettings';
import EnquiryForm from '@/components/EnquiryForm';

const icons: Record<string, typeof ShieldCheck> = {
  RefreshCw,
  IndianRupee,
  ShieldCheck,
  FileText,
  ClipboardCheck,
  CarFront,
};

export default function Services() {
  const settings = useSettings();
  const [services, setServices] = useState<Service[] | null>(null);

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data }) => {
        setServices(data ?? []);
      });
  }, []);

  return (
    <div className="container-x py-12">
      <h1 className="font-display text-3xl font-bold">Our Services</h1>
      <p className="mt-2 max-w-2xl text-ink-500">
        Buying a car from Everest Auto Empire is just the beginning. We handle everything else
        too — so you drive home worry-free.
      </p>

      {services === null ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon] ?? ShieldCheck;
            return (
              <div
                key={s.id}
                className="rounded-2xl border border-ink-100 p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-display mt-4 text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.description}</p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-14 grid gap-10 rounded-3xl border border-ink-100 bg-ink-50 p-8 lg:grid-cols-2 lg:p-12">
        <div>
          <h2 className="font-display text-2xl font-bold">Need Any of These Services?</h2>
          <p className="mt-3 text-ink-600">
            Send us a message and our team will get back to you the same day. You can also call
            us directly at{' '}
            <a href={`tel:${settings.phone}`} className="font-semibold text-brand-600">
              {settings.phone}
            </a>
            .
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <EnquiryForm compact />
        </div>
      </div>
    </div>
  );
}
