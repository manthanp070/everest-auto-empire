import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck, IndianRupee, Star, Users, CarFront, ArrowRight } from 'lucide-react';

const SHOWROOM_IMAGE = '/IMG_d707182a-bdba-46ac-98db-34428eacd35c.jpg';

export default function About() {
  return (
    <div>
      <section className="relative">
        <img
          src={SHOWROOM_IMAGE}
          alt="Everest Auto Empire showroom"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/80" />
        <div className="container-x relative flex min-h-[280px] flex-col justify-center py-16">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">About Us</h1>
          <p className="mt-3 max-w-xl text-ink-200">
            A name families across Gujarat trust for genuine second hand cars.
          </p>
        </div>
      </section>

      <section className="container-x grid items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold">The Everest Auto Empire Story</h2>
          <p className="mt-4 leading-relaxed text-ink-600">
            Everest Auto Empire is one of Gujarat's most famous names for genuine second hand
            cars. From our showroom in Rajkot we have served thousands of happy families across
            Gujarat — every car passes our 170-point quality check and comes with complete RC,
            insurance and finance support.
          </p>
          <p className="mt-4 leading-relaxed text-ink-600">
            Our promise is simple: a car you can trust, at a price you can afford. We do not
            hide accident history, we do not charge hidden fees, and we stand behind every car
            we sell.
          </p>
          <Link
            to="/cars"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            See Cars in Stock <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: CarFront, value: '2,000+', label: 'Cars Delivered' },
            { icon: Users, value: '5,000+', label: 'Happy Families' },
            { icon: Star, value: '4.9', label: 'Customer Rating' },
            { icon: ShieldCheck, value: '170', label: 'Point Inspection' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-ink-100 bg-ink-50 p-6 text-center">
              <s.icon className="mx-auto h-7 w-7 text-brand-600" />
              <p className="font-display mt-3 text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-ink-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink-50 py-16">
        <div className="container-x">
          <h2 className="font-display text-3xl font-bold text-center">Our Promise</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Quality Checked',
                text: 'Every car passes a 170-point inspection covering engine, suspension, electricals and accident history before it reaches our floor.',
              },
              {
                icon: FileCheck,
                title: 'Papers in Order',
                text: 'RC, insurance, NOC and name transfer — our team handles the complete documentation so you never run around the RTO.',
              },
              {
                icon: IndianRupee,
                title: 'Honest Pricing',
                text: 'One fair, fixed price for every car. No hidden charges, and finance from all major banks at the lowest rates.',
              },
            ].map((p) => (
              <div key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
