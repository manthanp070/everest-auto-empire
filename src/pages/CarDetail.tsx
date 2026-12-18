import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Fuel,
  Gauge,
  Cog,
  Users,
  Palette,
  FileText,
  Phone,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car } from '@/lib/types';
import { formatINR, formatKm } from '@/lib/types';
import { useSettings } from '@/lib/useSettings';
import EnquiryForm from '@/components/EnquiryForm';

export default function CarDetail() {
  const { id } = useParams<{ id: string }>();
  const settings = useSettings();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    supabase
      .from('cars')
      .select('*')
      .eq('id', id!)
      .maybeSingle()
      .then(({ data }) => {
        setCar(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Car not found</h1>
        <p className="mt-2 text-ink-500">This car may have been sold.</p>
        <Link
          to="/cars"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all cars
        </Link>
      </div>
    );
  }

  const images = car.image_urls.length > 0 ? car.image_urls : [''];
  const specs = [
    { icon: Calendar, label: 'Year', value: String(car.year) },
    { icon: Gauge, label: 'KM Driven', value: formatKm(car.km_driven) },
    { icon: Fuel, label: 'Fuel', value: car.fuel },
    { icon: Cog, label: 'Transmission', value: car.transmission },
    { icon: Users, label: 'Owners', value: `${car.owners}${car.owners === 1 ? 'st' : 'nd'} Owner` },
    { icon: Palette, label: 'Color', value: car.color || '-' },
  ];

  return (
    <div className="container-x py-8">
      <Link
        to="/cars"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to all cars
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-2xl bg-ink-100">
            <img
              src={images[activeImage]}
              alt={car.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                    i === activeImage ? 'border-brand-600' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-8">
            <h1 className="font-display text-3xl font-bold">{car.title}</h1>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {specs.map((s) => (
                <div key={s.label} className="rounded-xl border border-ink-100 bg-ink-50 p-4">
                  <s.icon className="h-5 w-5 text-brand-600" />
                  <p className="mt-2 text-xs uppercase tracking-wide text-ink-400">{s.label}</p>
                  <p className="text-sm font-semibold">{s.value}</p>
                </div>
              ))}
            </div>
            <h2 className="font-display mt-8 text-xl font-semibold">About this car</h2>
            <p className="mt-3 leading-relaxed text-ink-600">{car.description}</p>
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-600">
              <FileText className="h-5 w-5 shrink-0 text-brand-600" />
              Registration: {car.registration || 'Gujarat'} · Complete RC, insurance and RTO
              transfer support included.
            </div>
          </div>
        </div>

        <div>
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl border border-ink-100 p-6 shadow-sm">
              <p className="text-sm text-ink-500">Price</p>
              <p className="font-display text-3xl font-bold text-brand-600">
                {formatINR(car.price)}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white hover:bg-ink-800"
                >
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a
                  href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                    `Hi, I'm interested in the ${car.title} (${formatINR(car.price)}).`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-ink-100 p-6 shadow-sm">
              <h3 className="font-display mb-4 text-lg font-semibold">Enquire About This Car</h3>
              <EnquiryForm carId={car.id} carTitle={car.title} compact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
