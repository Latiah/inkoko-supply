import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { initHeroCanvas } from './webgl/heroCanvas';
import {
  BENTO_FEATURES,
  CATEGORY_TABS,
  HERO_IMAGE,
  HOTEL_PARTNERS,
  HOTEL_SECTOR_TABS,
  PRODUCT_LINES,
  TESTIMONIALS,
  WAREHOUSE_IMAGE,
  type HotelSector,
  type ProductCategory,
} from './data/supplyData';
import { ResilientImage } from './components/ResilientImage';
import { ContactPage } from './components/ContactPage';

type ActivePage = 'home' | 'contact';

export default function App() {
  const [page, setPage] = useState<ActivePage>('home');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [activeSector, setActiveSector] = useState<HotelSector>('all');
  const [inquiryProductLine, setInquiryProductLine] = useState<string>('');

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  useEffect(() => {
    if (page !== 'home') return;
    const cleanup = initHeroCanvas(heroCanvasRef.current);
    return () => cleanup();
  }, [page]);

  const openContactPage = (preselectedLine = '') => {
    setInquiryProductLine(preselectedLine);
    setPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId: string) => {
    if (page !== 'home') {
      setPage('home');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((item) => item.category === activeCategory);

  const filteredHotels =
    activeSector === 'all'
      ? HOTEL_PARTNERS
      : HOTEL_PARTNERS.filter((h) => h.sector === activeSector);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6f4] text-[#111614]">
      {/* Strictly 3-zone Top Bar Contract */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 site-header-glass border-b border-black/10">
        <div className="max-w-[1280px] mx-auto h-full px-5 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateHomeSection('top')}
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#111614] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg
              width="22"
              height="16"
              viewBox="0 0 28 18"
              fill="none"
              className="text-[#2f5238] shrink-0"
              aria-hidden="true"
            >
              <path
                d="M2 16L10.5 3L16 11.5L19.5 6.5L26 16H2Z"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
            <span>Inkoko Supply</span>
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#48544e]"
            aria-label="Primary"
          >
            <button
              type="button"
              onClick={() => navigateHomeSection('overview')}
              className="hover:text-[#111614] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigateHomeSection('products')}
              className="hover:text-[#111614] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Live Chickens
            </button>
            <button
              type="button"
              onClick={() => navigateHomeSection('hotels')}
              className="hover:text-[#111614] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Hotels
            </button>
            <button
              type="button"
              onClick={() => openContactPage()}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === 'contact'
                  ? 'text-[#111614] underline underline-offset-4'
                  : 'hover:text-[#111614]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openContactPage()}
              className="px-4 py-2 rounded-lg bg-[#2f5238] text-[#f4f6f4] text-sm font-medium hover:bg-[#24402b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Quote
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {page === 'contact' ? (
          <ContactPage
            initialProductLine={inquiryProductLine}
            onBackHome={() => setPage('home')}
          />
        ) : (
          <>
            {/* SECTION 1: Hero Split + Full-Width 4-Column Business Summary Strip */}
            <section className="relative pt-24 pb-14 md:pt-28 md:pb-20 overflow-hidden border-b border-black/10">
              <canvas
                ref={heroCanvasRef}
                className="hero-canvas-layer"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center py-2 md:py-6">
                    <p className="text-sm font-medium text-[#2f5238] mb-4">
                      Kigali, Rwanda · Healthy Live Chickens &amp; Farm Supply
                    </p>
                    <h1 className="text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold tracking-tight leading-[1.04] text-[#111614] max-w-xl">
                      Healthy live chickens supplied daily across Kigali.
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-[#48544e] leading-relaxed max-w-[54ch]">
                      Inkoko Supply raises and delivers healthy live broilers, pasture-raised local chickens, and vaccinated pullets across Kigali—serving households, events, farms, and leading hospitality partners.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => openContactPage()}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2f5238] text-[#f4f6f4] text-sm font-medium hover:bg-[#24402b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Order or Contact Us
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateHomeSection('hotels')}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/20 text-[#111614] text-sm font-medium hover:bg-[#e9eeea] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Hotels We Supply
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-black/10 bg-[#e9eeea]">
                      <ResilientImage
                        src={HERO_IMAGE.src}
                        alt={HERO_IMAGE.alt}
                        fallbackTitle="Inkoko Supply Kigali Live Chicken Farm"
                        className="w-full h-full lg:h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Full-width 4-column key facts row below Hero split */}
                <div className="mt-10 md:mt-14 pt-8 border-t border-black/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <div className="text-lg font-bold text-[#111614]">
                      100% Live &amp; Active
                    </div>
                    <p className="text-sm text-[#48544e] mt-1">
                      Vet-checked flocks delivered in airy crates
                    </p>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#111614]">
                      Gasabo &amp; Kimihurura
                    </div>
                    <p className="text-sm text-[#48544e] mt-1">
                      Local farm barns and KG 14 Ave pickup point
                    </p>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#111614] tabular-nums">
                      18+ Hospitality Accounts
                    </div>
                    <p className="text-sm text-[#48544e] mt-1">
                      Regular live-crate dispatches across Kigali
                    </p>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#111614]">
                      1 Bird to 200+ Crates
                    </div>
                    <p className="text-sm text-[#48544e] mt-1">
                      Home buyers, ceremonies, and hotel contracts
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: Business Overview — Establishing Local Presence */}
            <section id="overview" className="py-20 md:py-28">
              <div className="max-w-[1280px] mx-auto px-5 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className="lg:col-span-6">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border border-black/10 bg-[#e9eeea]">
                      <ResilientImage
                        src={WAREHOUSE_IMAGE.src}
                        alt={WAREHOUSE_IMAGE.alt}
                        fallbackTitle="Inkoko Supply Gasabo Poultry Barns"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-6">
                    <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight leading-[1.12] text-[#111614]">
                      Biosecure Kigali barns, honest live weights, and dawn crate delivery.
                    </h2>
                    <p className="text-base text-[#48544e] leading-relaxed">
                      Inkoko Supply operates clean, open-sided poultry houses in Gasabo alongside a convenient pickup point in Kimihurura. Whether you are buying a live local chicken for Sunday family lunch, stocking a backyard coop with vaccinated pullets, or managing bulk live crates for a Kigali hotel, you inspect healthy, active birds weighed transparently.
                    </p>

                    <div className="divide-y divide-black/10 border-t border-b border-black/10">
                      <div className="py-4 flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-[#111614]">
                          01. Veterinary Health Records
                        </span>
                        <span className="text-sm text-[#48544e] text-right">
                          Vaccinated, biosecure Gasabo flocks
                        </span>
                      </div>
                      <div className="py-4 flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-[#111614]">
                          02. Transparent Live Weighing
                        </span>
                        <span className="text-sm text-[#48544e] text-right">
                          Graded 1.4 kg – 2.5 kg live birds at pickup
                        </span>
                      </div>
                      <div className="py-4 flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-[#111614]">
                          03. Ventilated Crate Delivery
                        </span>
                        <span className="text-sm text-[#48544e] text-right">
                          Same-day drop-offs with RRA EBM invoicing
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 3: Live Flocks & Crates — Bento Visuals + Interactive Catalog */}
            <section
              id="products"
              className="py-20 md:py-28 bg-[#e9eeea] border-y border-black/10"
            >
              <div className="max-w-[1280px] mx-auto px-5 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div className="max-w-xl">
                    <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-tight leading-[1.1] text-[#111614]">
                      Live chickens we supply in Kigali.
                    </h2>
                    <p className="mt-3 text-base text-[#48544e]">
                      Live broilers, free-range local birds, and vaccinated pullets available individually or in ventilated transport crates.
                    </p>
                  </div>

                  {/* Interactive Category Filter Tabs */}
                  <div
                    className="inline-flex flex-wrap gap-1 p-1 bg-[#dfe6e1] rounded-lg self-start"
                    role="tablist"
                    aria-label="Filter live chicken categories"
                  >
                    {CATEGORY_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === tab.id}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          activeCategory === tab.id
                            ? 'bg-[#f4f6f4] text-[#111614] shadow-sm'
                            : 'text-[#48544e] hover:text-[#111614]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Asymmetric Bento Visual Showcase */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-12">
                  {BENTO_FEATURES.map((card, idx) => (
                    <article
                      key={card.id}
                      onClick={() => setActiveCategory(card.category)}
                      className={`group relative rounded-xl overflow-hidden border border-black/10 bg-[#111614] cursor-pointer ${
                        idx === 0
                          ? 'lg:col-span-7 lg:row-span-2 min-h-[340px] lg:min-h-[480px]'
                          : 'lg:col-span-5 min-h-[230px]'
                      }`}
                    >
                      <ResilientImage
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fallbackTitle={card.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8 text-[#f4f6f4]">
                        <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#f4f6f4]/85 max-w-[44ch]">
                          {card.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Structured Catalog List */}
                <div className="bg-[#f4f6f4] border border-black/10 rounded-xl divide-y divide-black/10">
                  {filteredProducts.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#48544e]">
                          <span className="font-medium text-[#2f5238]">
                            {item.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{item.packFormat}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.stockStatus}</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#111614]">
                          {item.name}
                        </h3>
                        <p className="text-sm text-[#48544e]">
                          {item.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openContactPage(item.categoryLabel)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-black/20 text-xs font-medium text-[#111614] hover:bg-[#e9eeea] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
                      >
                        Request Price / Reserve
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 4: Hotels We Normally Work With + Adjacent Proof */}
            <section id="hotels" className="py-20 md:py-28">
              <div className="max-w-[1280px] mx-auto px-5 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div className="max-w-xl">
                    <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-tight leading-[1.1] text-[#111614]">
                      Hotels &amp; hospitality partners we normally work with.
                    </h2>
                    <p className="mt-3 text-base text-[#48544e]">
                      From five-star convention properties in Nyarugenge and Kimihurura to boutique hotels and lodges, our farm trucks deliver live poultry crates across Kigali on standing weekly schedules.
                    </p>
                  </div>

                  {/* Interactive Sector Filter */}
                  <div
                    className="inline-flex flex-wrap gap-1 p-1 bg-[#e9eeea] rounded-lg self-start"
                    role="tablist"
                    aria-label="Filter hospitality partners"
                  >
                    {HOTEL_SECTOR_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeSector === tab.id}
                        onClick={() => setActiveSector(tab.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          activeSector === tab.id
                            ? 'bg-[#f4f6f4] text-[#111614] shadow-sm'
                            : 'text-[#48544e] hover:text-[#111614]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Partner Grid (Single-Elevation Cards, Unboxed Metadata) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {filteredHotels.map((partner) => (
                    <article
                      key={partner.id}
                      className="bg-[#e9eeea] border border-black/10 rounded-xl p-6 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="text-xs text-[#48544e] flex flex-wrap items-center gap-1.5 mb-2">
                          <span className="font-medium text-[#2f5238]">
                            {partner.sectorLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{partner.district}</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#111614] flex items-start gap-2">
                          <Building2
                            className="w-4 h-4 text-[#2f5238] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{partner.name}</span>
                        </h3>
                        <p className="mt-3 text-sm text-[#111614] font-medium">
                          {partner.supplyScope}
                        </p>
                        <p className="mt-2 text-xs text-[#48544e] leading-relaxed">
                          {partner.notes}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-black/10 text-xs font-mono-tabular text-[#48544e]">
                        {partner.cadence}
                      </div>
                    </article>
                  ))}
                </div>

                {/* Adjacent Proof & Attributable Hospitality Testimonials */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TESTIMONIALS.map((t) => (
                    <blockquote
                      key={t.person}
                      className="bg-[#f4f6f4] border border-black/10 rounded-xl p-7 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#2f5238]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.outcome}</span>
                        </div>
                        <p className="text-base text-[#111614] leading-relaxed">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </div>
                      <footer className="pt-4 border-t border-black/10 text-sm">
                        <div className="font-bold text-[#111614]">
                          {t.person}
                        </div>
                        <div className="text-[#48544e]">
                          {t.role} · {t.organization}
                        </div>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 5: Direct Contact CTA Band */}
            <section className="py-16 md:py-24 bg-[#e9eeea] border-t border-black/10">
              <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight leading-[1.1] text-[#111614]">
                    Looking for today&apos;s live chicken rates or a hotel crate schedule?
                  </h2>
                  <p className="mt-3 text-base text-[#48544e]">
                    Visit our pickup point on KG 14 Ave in Kimihurura or message our Kigali farm desk for current live flock sizes and delivery windows.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#48544e]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#2f5238]" aria-hidden="true" />
                      KG 14 Ave, Kimihurura, Kigali
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                      <Phone className="w-4 h-4 text-[#2f5238]" aria-hidden="true" />
                      +250 788 000 412
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openContactPage()}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2f5238] text-[#f4f6f4] text-sm font-medium hover:bg-[#24402b] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Open Contact Page
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/10 bg-[#f4f6f4] py-8">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#48544e]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#111614]">Inkoko Supply</span>
            <span aria-hidden="true">·</span>
            <span>Live Poultry &amp; Farm Supply · Kigali, Rwanda</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateHomeSection('overview')}
              className="hover:text-[#111614] transition-colors cursor-pointer whitespace-nowrap"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigateHomeSection('products')}
              className="hover:text-[#111614] transition-colors cursor-pointer whitespace-nowrap"
            >
              Live Chickens
            </button>
            <button
              type="button"
              onClick={() => navigateHomeSection('hotels')}
              className="hover:text-[#111614] transition-colors cursor-pointer whitespace-nowrap"
            >
              Hotels
            </button>
            <button
              type="button"
              onClick={() => openContactPage()}
              className="hover:text-[#111614] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </div>

          <span>© 2026 Inkoko Supply Ltd.</span>
        </div>
      </footer>
    </div>
  );
}
