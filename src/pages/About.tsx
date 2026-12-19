import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck, IndianRupee, Star, Users, CarFront, ArrowRight } from 'lucide-react';

const SHOWROOM_IMAGE = '/IMG_cdd9234e-2e13-4264-8052-82615bac13fb.jpg';

export default function About() {
  return (
    <div>
      <section className="overflow-hidden bg-ink-950">
        <div className="container-x grid min-h-[440px] lg:grid-cols-[0.86fr_1.14fr]">
          <div className="flex flex-col justify-center py-14 sm:py-16 lg:py-20 lg:pr-14">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
              <span className="h-px w-10 bg-brand-500" />
              About Everest Auto Empire
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Trust is built one car at a time.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-200 sm:text-lg">
              A genuine second hand car showroom in Rajkot, helping families across Gujarat buy
              with confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-sm text-ink-300">
              <span><strong className="text-white">170-point</strong> inspection</span>
              <span><strong className="text-white">Complete</strong> documentation</span>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden border-t-4 border-brand-500 lg:min-h-[440px] lg:border-l-4 lg:border-t-0">
            <img
              src={SHOWROOM_IMAGE}
              alt="Inside the Everest Auto Empire showroom in Rajkot"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:bottom-7 sm:left-7">
              Our showroom · Rajkot
            </p>
          </div>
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
