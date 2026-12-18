import { useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { KIGALI_DELIVERY_ZONES } from '../data/supplyData';

interface ContactPageProps {
  initialProductLine: string;
  onBackHome: () => void;
}

type CustomerKind = 'hotel' | 'business' | 'individual';

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactPage({
  initialProductLine,
  onBackHome,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contact, setContact] = useState('');
  const [customerKind, setCustomerKind] = useState<CustomerKind>('hotel');
  const [productLine, setProductLine] = useState(
    initialProductLine || 'Live Broilers & Local Free-Range'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[+\d][\d\s()-]{7,}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      next.contact = 'Enter a valid email address or Rwanda phone number (e.g. +250 788 ...).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share how many live birds or crates you need and your Kigali location.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }
    setErrors({});
    const code = `INK-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setOrganization('');
    setContact('');
    setMessage('');
    setErrors({});
  };

  return (
    <section className="pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#48544e] hover:text-[#111614] transition-colors cursor-pointer mb-8 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Business Overview
        </button>

        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#2f5238] mb-3">
            Kigali Live Poultry Desk · Direct Orders &amp; Farm Pickups
          </p>
          <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.06] text-[#111614]">
            Order live chickens or set up hotel supply in Kigali.
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#48544e] leading-relaxed">
            Whether you want a single live local chicken for home, vaccinated layer pullets, or weekly live crates for a hotel or event, reach our Kigali farm desk directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Kigali Addresses & Live Crate Dispatch */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#e9eeea] border border-black/10 rounded-xl p-6 md:p-8 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#111614]">
                  Visit or Call in Kigali
                </h2>
                <p className="text-sm text-[#48544e] mt-1">
                  Live bird pickup point and Gasabo farm dispatch.
                </p>
              </div>

              <div className="space-y-5 pt-2 border-t border-black/10">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#2f5238] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#111614]">
                      Kimihurura Pickup Point
                    </div>
                    <p className="text-sm text-[#48544e] mt-0.5">
                      KG 14 Ave, Plot 28, Kimihurura, Kigali, Rwanda
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#2f5238] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#111614]">
                      Gasabo Poultry Barns
                    </div>
                    <p className="text-sm text-[#48544e] mt-0.5">
                      Rusororo &amp; Masoro Corridor, Gasabo District, Kigali
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#2f5238] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#111614]">
                      Phone &amp; WhatsApp Order Desk
                    </div>
                    <p className="text-sm text-[#48544e] font-mono-tabular mt-0.5">
                      +250 788 000 412
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 text-[#2f5238] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#111614]">
                      Hotel &amp; Bulk Flock Contracts
                    </div>
                    <p className="text-sm text-[#48544e] mt-0.5">
                      orders@inkokosupply.rw
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#2f5238] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#111614]">
                      Pickup &amp; Dispatch Hours
                    </div>
                    <p className="text-sm text-[#48544e] font-mono-tabular mt-0.5">
                      Mon – Sat · 06:00 – 18:00 CAT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#f4f6f4] border border-black/10 rounded-xl p-6 md:p-8">
              <h2 className="text-lg font-bold text-[#111614] mb-4">
                Kigali Live-Crate Dispatch Windows
              </h2>
              <div className="divide-y divide-black/10">
                {KIGALI_DELIVERY_ZONES.map((row) => (
                  <div key={row.zone} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-semibold text-[#111614]">
                        {row.zone}
                      </span>
                      <span className="text-xs font-mono-tabular text-[#2f5238] whitespace-nowrap shrink-0">
                        {row.window}
                      </span>
                    </div>
                    <p className="text-xs text-[#48544e] mt-1">{row.coverage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#e9eeea] border border-black/10 rounded-xl p-6 md:p-10">
              {submittedRef ? (
                <div className="py-8 space-y-6">
                  <div className="inline-flex items-center gap-2.5 text-[#2f5238] font-semibold">
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>Live Flock Inquiry Received</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#111614]">
                    Thank you, {name}.
                  </h2>
                  <p className="text-base text-[#48544e] leading-relaxed">
                    Your inquiry for{' '}
                    <span className="font-medium text-[#111614]">
                      {productLine}
                    </span>{' '}
                    has been logged with our Kigali farm desk under reference{' '}
                    <span className="font-mono-tabular font-semibold text-[#111614]">
                      {submittedRef}
                    </span>
                    . We will reach out at{' '}
                    <span className="font-medium text-[#111614]">
                      {contact}
                    </span>{' '}
                    with today&apos;s live bird availability and dispatch timing.
                  </p>
                  <div className="pt-4 border-t border-black/10 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-lg bg-[#2f5238] text-[#f4f6f4] text-sm font-medium hover:bg-[#24402b] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Send Another Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="px-5 py-2.5 rounded-lg border border-black/20 text-[#111614] text-sm font-medium hover:bg-[#dfe6e1] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Return to Overview
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[#111614]">
                      Request Today&apos;s Live Bird Pricing or Schedule Delivery
                    </h2>
                    <p className="text-sm text-[#48544e] mt-1">
                      Tell us which live chickens you need and whether you are ordering for a hotel, event, farm, or household in Kigali.
                    </p>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#111614] mb-2">
                      Customer Type
                    </span>
                    <div
                      className="inline-flex flex-wrap gap-1 p-1 bg-[#dfe6e1] rounded-lg"
                      role="radiogroup"
                      aria-label="Customer type"
                    >
                      {(
                        [
                          { id: 'hotel', label: 'Hotel / Lodge' },
                          { id: 'business', label: 'Event / Restaurant / Farm' },
                          { id: 'individual', label: 'Home / Individual Buyer' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={customerKind === opt.id}
                          onClick={() => setCustomerKind(opt.id)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            customerKind === opt.id
                              ? 'bg-[#f4f6f4] text-[#111614] shadow-sm'
                              : 'text-[#48544e] hover:text-[#111614]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111614] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Jean-Paul Habimana"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#f4f6f4] border border-black/15 text-sm text-[#111614] placeholder:text-[#48544e]/60"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#9b2c2c] mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-sm font-medium text-[#111614] mb-1.5"
                      >
                        Hotel, Farm or Neighborhood
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. Kiyovu / Serena Purchasing"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#f4f6f4] border border-black/15 text-sm text-[#111614] placeholder:text-[#48544e]/60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="block text-sm font-medium text-[#111614] mb-1.5"
                      >
                        Phone Number or Email
                      </label>
                      <input
                        id="contact-channel"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+250 788 ... or buyer@hotel.rw"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#f4f6f4] border border-black/15 text-sm text-[#111614] placeholder:text-[#48544e]/60"
                      />
                      {errors.contact && (
                        <p className="text-xs text-[#9b2c2c] mt-1.5">
                          {errors.contact}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-line"
                        className="block text-sm font-medium text-[#111614] mb-1.5"
                      >
                        Live Flock Type
                      </label>
                      <select
                        id="contact-line"
                        value={productLine}
                        onChange={(e) => setProductLine(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#f4f6f4] border border-black/15 text-sm text-[#111614]"
                      >
                        <option value="Live Broilers & Local Free-Range">
                          Live Broilers &amp; Local Free-Range
                        </option>
                        <option value="Live Broilers">
                          Live Broilers (1.6 – 2.5 kg)
                        </option>
                        <option value="Local Free-Range">
                          Local Free-Range Chickens (Inyarwanda)
                        </option>
                        <option value="Pullets & Chicks">
                          Point-of-Lay Pullets &amp; Chicks
                        </option>
                        <option value="Hotel & Event Crates">
                          Hotel &amp; Event Live Crates
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#111614] mb-1.5"
                    >
                      Number of Live Birds / Crates &amp; Delivery Location
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share how many live chickens or crates you need, preferred weight range, and your Kigali neighborhood or hotel delivery point."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#f4f6f4] border border-black/15 text-sm text-[#111614] placeholder:text-[#48544e]/60 resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#9b2c2c] mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#48544e]">
                      Direct response from Kigali farm desk · Same day
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#2f5238] text-[#f4f6f4] text-sm font-medium hover:bg-[#24402b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Send Live Flock Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
