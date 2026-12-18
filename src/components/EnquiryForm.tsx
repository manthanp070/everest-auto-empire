import { useState, type FormEvent } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Props = {
  carId?: string;
  carTitle?: string;
  compact?: boolean;
};

export default function EnquiryForm({ carId, carTitle, compact }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(carTitle ? `I'm interested in the ${carTitle}.` : '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('enquiries').insert({
      name,
      phone,
      email,
      message,
      car_id: carId ?? null,
    });
    setStatus(error ? 'error' : 'sent');
    if (!error) {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
        <CheckCircle className="h-5 w-5 shrink-0" />
        Thank you! Your enquiry has been received. We will call you back shortly.
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <form onSubmit={submit} className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className={compact ? 'space-y-3' : 'grid gap-4 sm:grid-cols-2'}>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name *"
          className={inputClass}
        />
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Mobile number *"
          className={inputClass}
        />
      </div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email (optional)"
        className={inputClass}
      />
      <textarea
        rows={compact ? 2 : 4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your message"
        className={inputClass}
      />
      {status === 'error' && (
        <p className="text-sm text-red-600">
          Something went wrong while sending. Please call us instead.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
        Send Enquiry
      </button>
    </form>
  );
}
