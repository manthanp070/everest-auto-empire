import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car } from '@/lib/types';
import { formatINR, formatKm } from '@/lib/types';
import CarForm from './CarForm';

export default function AdminCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Car | null>(null);
  const [showForm, setShowForm] = useState(false);

  function load() {
    supabase
      .from('cars')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setCars(data);
        setLoading(false);
      });
  }

  useEffect(load, []);

  async function remove(car: Car) {
    if (!window.confirm(`Delete "${car.title}" from stock? This cannot be undone.`)) return;
    await supabase.from('cars').delete().eq('id', car.id);
    load();
  }

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (showForm) {
    return (
      <CarForm
        initial={editing}
        onDone={() => {
          setShowForm(false);
          setEditing(null);
          load();
        }}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Cars ({cars.length})</h1>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <Plus className="h-4 w-4" /> Add Car
        </button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-ink-100 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase tracking-wide text-ink-500">
            <tr>
              <th className="px-4 py-3">Car</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">KM</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id} className="border-b border-ink-50 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {car.image_urls[0] && (
                      <img src={car.image_urls[0]} alt="" className="h-10 w-14 rounded-md object-cover" />
                    )}
                    <div>
                      <p className="font-medium">{car.title}</p>
                      <p className="text-xs text-ink-400">
                        {car.year} · {car.fuel} · {car.transmission}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold">{formatINR(Number(car.price))}</td>
                <td className="px-4 py-3 text-ink-500">{formatKm(car.km_driven)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      car.status === 'available'
                        ? 'bg-green-50 text-green-700'
                        : car.status === 'reserved'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-ink-100 text-ink-500'
                    }`}
                  >
                    {car.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => {
                        setEditing(car);
                        setShowForm(true);
                      }}
                      className="rounded-lg p-2 text-ink-500 hover:bg-ink-50 hover:text-brand-600"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => remove(car)}
                      className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
