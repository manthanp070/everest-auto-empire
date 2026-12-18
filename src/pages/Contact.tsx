import { MapPin, Phone, Clock, Instagram } from 'lucide-react';
import { useSettings } from '@/lib/useSettings';
import EnquiryForm from '@/components/EnquiryForm';

export default function Contact() {
  const settings = useSettings();

  return (
    <div className="container-x py-12">
      <h1 className="font-display text-3xl font-bold">Contact Us</h1>
      <p className="mt-2 text-ink-500">
        Call, message or visit — we are happy to help you find your next car.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          {[
            { icon: Phone, title: 'Call Us', value: settings.phone, href: `tel:${settings.phone}` },
            {
              icon: Instagram,
              title: 'Instagram',
              value: 'everest_auto_empire',
              href: settings.instagram,
            },
            { icon: MapPin, title: 'Showroom', value: settings.address },
            { icon: Clock, title: 'Timings', value: settings.timings },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-ink-100 p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="mt-0.5 text-sm text-ink-600 hover:text-brand-600"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-0.5 text-sm text-ink-600">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-ink-100 p-6 shadow-sm lg:p-8">
          <h2 className="font-display mb-5 text-xl font-semibold">Send an Enquiry</h2>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
