import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  IndianRupee,
  FileCheck,
  ArrowRight,
  Star,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Car, Service, Testimonial } from '@/lib/types';
import { useSettings } from '@/lib/useSettings';
import CarCard from '@/components/CarCard';
import EnquiryForm from '@/components/EnquiryForm';

const HERO_IMAGE = '/Everest_Auto_Empire_at_Sunset.png';
const ABOUT_IMAGE = '/IMG_cdd9234e-2e13-4264-8052-82615bac13fb.jpg';

const iconMap: Record<string, typeof ShieldCheck> = {
  RefreshCw: ShieldCheck,
  IndianRupee,
  ShieldCheck,
  FileText: FileCheck,
  ClipboardCheck: FileCheck,
  CarFront: ShieldCheck,
};

export default function Home() {
  const settings = useSettings();
  const [featured, setFeatured] = useState<Car[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    supabase
      .from('cars')
      .select('*')
      .eq('status', 'available')
      .eq('featured', true)
      .limit(6)
      .then(({ data }) => data && setFeatured(data));
    supabase
      .from('services')
      .select('*')
      .eq('active', true)
      .order('sort_order')
      .then(({ data }) => data && setServices(data));
    supabase
      .from('testimonials')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(4)
      .then(({ data }) => data && setTestimonials(data));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[580px] overflow-hidden md:min-h-[650px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-no-repeat bg-[center_42%] md:bg-[center_50%]"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/68 to-ink-950/18" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950/45 to-transparent" />
        <div className="container-x relative flex min-h-[580px] items-center py-16 md:min-h-[650px] md:py-20">
          <div className="max-w-2xl rounded-3xl border border-white/10 bg-ink-950/20 p-5 shadow-2xl backdrop-blur-[2px] sm:p-7 lg:p-8">
            <span className="mb-4 inline-flex rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-black/20">
              Everest Auto Empire · Rajkot
            </span>
            <h1 className="max-w-[620px] font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl xl:text-[3.5rem]">
              {settings.hero_title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-100 sm:text-lg">
              {settings.hero_subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Browse Cars in Stock <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${settings.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> {settings.phone}
            </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-x grid grid-cols-1 gap-6 py-8 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: '170-Point Quality Check', text: 'Every car inspected before sale' },
            { icon: FileCheck, title: 'Complete Documentation', text: 'RC, insurance and RTO handled' },
            { icon: IndianRupee, title: 'Fair & Fixed Price', text: 'No hidden charges, finance available' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold">{item.title}</p>
                <p className="text-sm text-ink-500">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured cars */}
      <section className="container-x py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold">Featured Cars</h2>
            <p className="mt-2 text-ink-500">Hand-picked cars ready for test drive today</p>
          </div>
          <Link
            to="/cars"
            className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline sm:inline-flex"
          >
            View all stock <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {featured.length === 0 ? (
          <p className="text-ink-500">New stock arriving soon. Please check back or call us.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
        <Link
          to="/cars"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 sm:hidden"
        >
          View all stock <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="bg-ink-50 py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl font-bold">More Than Just Sales</h2>
            <p className="mt-2 text-ink-500">Everything you need under one roof</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => {
                const Icon = iconMap[s.icon] ?? ShieldCheck;
                return (
                  <div
                    key={s.id}
                    className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5 transition-shadow hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500">{s.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* About teaser */}
      <section className="container-x py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img
            src={ABOUT_IMAGE}
            alt="Customer at Everest Auto Empire"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className="font-display text-3xl font-bold">Why Families Across Gujarat Trust Us</h2>
            <p className="mt-4 leading-relaxed text-ink-600">
              {settings.about_text}
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
            >
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-ink-950 py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl font-bold text-white">What Our Customers Say</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-2xl bg-ink-900 p-5">
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-200">"{t.comment}"</p>
                  <p className="mt-4 text-sm font-semibold text-white">
                    {t.name} <span className="font-normal text-ink-400">· {t.city}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact strip */}
      <section className="container-x py-16">
        <div className="grid gap-10 rounded-3xl border border-ink-100 bg-ink-50 p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="font-display text-3xl font-bold">Visit Our Showroom</h2>
            <p className="mt-3 text-ink-600">
              Walk in for a test drive, or send an enquiry and we will call you back.
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                {settings.address}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-600" />
                <a href={`tel:${settings.phone}`} className="font-semibold hover:underline">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-brand-600" />
                {settings.timings}
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-display mb-4 text-lg font-semibold">Get a Call Back</h3>
            <EnquiryForm compact />
          </div>
        </div>
      </section>
    </div>
  );
}
