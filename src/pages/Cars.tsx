import { useEffect, useMemo, useState } from 'react';
import { Loader2, SearchX } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car } from '@/lib/types';
import CarCard from '@/components/CarCard';

const FUELS = ['All', 'Petrol', 'Diesel', 'CNG'];
const TRANSMISSIONS = ['All', 'Manual', 'Automatic'];

export default function Cars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [brand, setBrand] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    supabase
      .from('cars')
      .select('*')
      .in('status', ['available', 'reserved'])
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setCars(data);
        setLoading(false);
      });
  }, []);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(cars.map((c) => c.brand))).sort()],
    [cars]
  );

  const filtered = cars.filter((c) => {
    if (brand !== 'All' && c.brand !== brand) return false;
    if (fuel !== 'All' && c.fuel !== fuel) return false;
    if (transmission !== 'All' && c.transmission !== transmission) return false;
    if (query && !`${c.title} ${c.brand} ${c.model}`.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  const selectClass =
    'rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <div className="container-x py-10">
      <h1 className="font-display text-3xl font-bold">Cars in Stock</h1>
      <p className="mt-2 text-ink-500">
        {filtered.length} car{filtered.length !== 1 ? 's' : ''} available · every car quality
        checked and fully documented
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name..."
          className="w-full rounded-lg border border-ink-200 px-3.5 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-56"
        />
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className={selectClass}>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b === 'All' ? 'All Brands' : b}
            </option>
          ))}
        </select>
        <select value={fuel} onChange={(e) => setFuel(e.target.value)} className={selectClass}>
          {FUELS.map((f) => (
            <option key={f} value={f}>
              {f === 'All' ? 'All Fuel Types' : f}
            </option>
          ))}
        </select>
        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
          className={selectClass}
        >
          {TRANSMISSIONS.map((t) => (
            <option key={t} value={t}>
              {t === 'All' ? 'All Transmissions' : t}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-ink-400">
          <SearchX className="h-10 w-10" />
          <p>No cars match your filters right now.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
