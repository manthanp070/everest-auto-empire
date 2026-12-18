import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Car as CarIcon, Inbox, IndianRupee, Wrench } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car, Enquiry } from '@/lib/types';
import { formatINR } from '@/lib/types';

export default function AdminDashboard() {
  const [cars, setCars] = useState<Car[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  useEffect(() => {
    supabase.from('cars').select('*').then(({ data }) => data && setCars(data));
    supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => data && setEnquiries(data));
  }, []);

  const available = cars.filter((c) => c.status === 'available').length;
  const sold = cars.filter((c) => c.status === 'sold').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
  const stockValue = cars
    .filter((c) => c.status !== 'sold')
    .reduce((sum, c) => sum + Number(c.price), 0);

  const stats = [
    { icon: CarIcon, label: 'Cars in Stock', value: String(available), to: '/admin/cars' },
    { icon: Inbox, label: 'New Enquiries', value: String(newEnquiries), to: '/admin/enquiries' },
    { icon: IndianRupee, label: 'Stock Value', value: formatINR(stockValue), to: '/admin/cars' },
    { icon: Wrench, label: 'Cars Sold', value: String(sold), to: '/admin/cars' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="rounded-2xl border border-ink-100 bg-white p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <s.icon className="h-5 w-5" />
            </div>
            <p className="font-display mt-3 text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-ink-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <h2 className="font-display mt-10 text-lg font-semibold">Latest Enquiries</h2>
      {enquiries.length === 0 ? (
        <p className="mt-3 text-sm text-ink-500">No enquiries yet.</p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl border border-ink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-xs uppercase tracking-wide text-ink-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="hidden px-4 py-3 sm:table-cell">Message</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.slice(0, 5).map((e) => (
                <tr key={e.id} className="border-b border-ink-50 last:border-0">
                  <td className="px-4 py-3 font-medium">{e.name}</td>
                  <td className="px-4 py-3">{e.phone}</td>
                  <td className="hidden max-w-xs truncate px-4 py-3 text-ink-500 sm:table-cell">
                    {e.message}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        e.status === 'new'
                          ? 'bg-blue-50 text-blue-700'
                          : e.status === 'contacted'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-green-50 text-green-700'
                      }`}
                    >
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
