import { Link } from 'react-router-dom';
import { Calendar, Fuel, Gauge, MapPin } from 'lucide-react';
import type { Car } from '@/lib/types';
import { formatINR, formatKm } from '@/lib/types';

export default function CarCard({ car }: { car: Car }) {
  const image = car.image_urls[0] ?? '';

  return (
    <Link
      to={`/cars/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        {image ? (
          <img
            src={image}
            alt={car.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-400">No image</div>
        )}
        {car.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display font-semibold text-ink-900">{car.title}</h3>
        <p className="mt-1 text-xl font-bold text-brand-600">{formatINR(car.price)}</p>

        <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-ink-600">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-brand-500" /> {car.year}
          </span>
          <span className="flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5 text-brand-500" /> {formatKm(car.km_driven)}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="h-3.5 w-3.5 text-brand-500" /> {car.fuel}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3 text-xs text-ink-500">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {car.registration || 'Gujarat'}
          </span>
          <span className="font-semibold text-brand-600 group-hover:underline">View details</span>
        </div>
      </div>
    </Link>
  );
}
