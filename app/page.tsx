"use client";

import React from "react";

type Project = {
  no: number;
  client: string;
  scope: string;
  valueRM: number;
};

const COMPANY = {
  name: "Zara Diversified Sdn Bhd",
  short: "ZDSB",
  ownership: "100% Bumiputera", // :contentReference[oaicite:4]{index=4}
  registrationNo: "671577 K", // :contentReference[oaicite:5]{index=5}

  // NOTE: The PDF contains 2 different “established” statements:
  // - Incorporated date shown as 04 Nov 2004 in Company Info :contentReference[oaicite:6]{index=6}
  // - Another page mentions established 04 Nov 2014 :contentReference[oaicite:7]{index=7}
  incorporatedDate: "04 November 2004",
  profileNotesEstablished: "04 November 2014",

  registeredAddress: "2nd Floor, J-3A-2, Jalan GC11, Glomac Cyberjaya, Cyber 4, 63000 Cyberjaya, Selangor",
  registeredTel: "03 8734 2035",
  registeredFax: "03 8734 2035",
  email: "general@zaradiversified.com",

  branchAddress1: "No. 3-G, Jalan KIP Sentral 1, KIP Sentral at Metro Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
  branchAddress2: "No. 3AG & 3A1, Jalan KIP Sentral 1, KIP Sentral at Metro Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
  branchTel: "03 8888 0851",
  branchFax: "03 8734 2035",

  // Company info page also states office phone/fax as 03 9100 3809 :contentReference[oaicite:8]{index=8}
  officeTelAlt: "03 9100 3809",
  officeFaxAlt: "03 9100 3809",

  coreBusiness: "Supply and Services", // :contentReference[oaicite:9]{index=9}
  authorizedCapital: "RM 1,000,000",
  paidUpCapital: "RM 1,000,000",
};

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Track Record", href: "#track-record" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    title: "Supply & Services (Core Business)",
    bullets: [
      "Procurement and supply support for institutional needs",
      "Delivery coordination and documentation-ready handover",
      "Multi-category supply and service capability",
    ],
    sourceNote: "Core business: Supply & Services.",
  },
  {
    title: "Halal Food Production & Distribution",
    bullets: [
      "Active in production and distribution of halal ready-to-cook/ready-to-eat food",
      "Own production facility stated in Puchong, Selangor",
    ],
    sourceNote: "Halal food production/distribution with own factory in Puchong.",
  },
  {
    title: "Sole Agent — Dr. Kong Brand",
    bullets: [
      "Healthy footwear and foot-care products for all ages",
      "Brand promotion, positioning and quality assurance as sole agent",
    ],
    sourceNote: "Sole agent for Dr. Kong brand.",
  },
  {
    title: "Medical / Prosthetics / Orthotics (Other Business Types)",
    bullets: [
      "Manufacture and sale of prosthetic and orthotic items and surgical instruments",
      "Medical equipment and pharmaceutical products",
      "Facilities/services for outpatient and inpatient treatment related to prosthetics & orthotics practice",
      "Hospital equipment, medical supplies, drugs and pharmaceuticals; textiles and disposable/reusable medical clothing & tools",
    ],
    sourceNote: "Other listed business types in the company profile.",
  },
];

const MISSION_EN = [
  "To develop steadily, with quality and aligned to the future.",
  "To strengthen human capital within the company team.",
  "To deliver continuous returns that strengthen and stabilize the company, creating opportunities through more efficient planning.",
  "To provide quality products and services.",
];

const VISION_EN = [
  "To grow as a Bumiputera contractor in the supply and services industry across diverse equipment categories.",
  "To grow and become a key contributor towards the excellence of ZDSB.",
];

const GOALS_EN = [
  "To build a strong foundation that ensures continuous revenue returns in every project undertaken by the company.",
  "To focus on existing business while enhancing marketing strategy, sales, and business development.",
];

// Track record: extracted from the “No. Pelanggan dan Kerja-Kerja” list (1–30) :contentReference[oaicite:10]{index=10}
const PROJECTS: Project[] = [
  { no: 1, client: "Telekom Malaysia Berhad", scope: "Supply, install and commission Lathe Machine", valueRM: 529_500.12 },
  { no: 2, client: "SIRIM Berhad", scope: "Supply and install ADTECH Broadband Test Systems including training", valueRM: 368_000.0 },
  { no: 3, client: "Telekom Malaysia Berhad", scope: "Supply, install and commission Splitting Machine", valueRM: 655_590.25 },
  { no: 4, client: "Forest Research Institute Malaysia (FRIM)", scope: "Supply and install vehicle spare parts", valueRM: 93_000.0 },
  { no: 5, client: "Jabatan Marin dan Polis Malaysia", scope: "Supply, deliver and install marine equipment", valueRM: 175_000.0 },
  { no: 6, client: "Kementerian Pertahanan Malaysia", scope: "Supply and install vehicle spare parts and accessory equipment", valueRM: 82_000.52 },
  { no: 7, client: "Kementerian Pembangunan dan Perancangan Wilayah", scope: "Supply and deliver PA System", valueRM: 498_000.0 },
  { no: 8, client: "Jabatan Laut Malaysia", scope: "Supply and deliver shoes and uniforms", valueRM: 198_740.0 },
  { no: 9, client: "Jabatan Laut Malaysia", scope: "Supply and deliver marine equipment", valueRM: 58_977.8 },
  { no: 10, client: "KEMAS Selangor", scope: "Supply and deliver communication equipment", valueRM: 69_770.56 },
  { no: 11, client: "Maritim Malaysia", scope: "Supply and deliver life jacket", valueRM: 350_200.3 },
  { no: 12, client: "Maritim Malaysia", scope: "Supply and deliver binocular", valueRM: 169_231.0 },
  { no: 13, client: "Maritim Malaysia", scope: "Supply and deliver man overboard", valueRM: 94_715.55 },
  { no: 14, client: "Maritim Malaysia", scope: "Supply and deliver Test Pilot boot and pepper spray", valueRM: 214_566.3 },
  { no: 15, client: "Maritim Malaysia", scope: "Supply and deliver flashlight, starbicscope and helmet", valueRM: 349_752.0 },
  { no: 16, client: "Maritim Malaysia", scope: "Supply and deliver handcuff", valueRM: 115_700.14 },
  { no: 17, client: "Jabatan Perangkaan Malaysia", scope: "Supply and deliver air conditioner", valueRM: 38_900.54 },
  { no: 18, client: "Jabatan Audit Negara", scope: "Supply and deliver billboard", valueRM: 29_765.41 },
  { no: 19, client: "Maritim Malaysia", scope: "Supply and deliver Helicopter Flying Headset", valueRM: 35_890.0 },
  { no: 20, client: "Maritim Malaysia", scope: "Supply and deliver 20 sets Numerical Flag", valueRM: 9_900.0 },
  { no: 21, client: "Maritim Malaysia", scope: "Supply and deliver 20 units Helicopter Flying Headset", valueRM: 35_890.0 },
  { no: 22, client: "Maritim Malaysia", scope: "Supply, deliver, test and commission 40 units Marine Binoculars Waterproof", valueRM: 74_000.0 },
  { no: 23, client: "Maritim Malaysia", scope: "Supply and deliver 10 units Canon 10x30 IS Image Stabilized Binocular", valueRM: 29_850.0 },
  { no: 24, client: "Jabatan Pelajaran Negeri", scope: "Supply and deliver measurement equipment", valueRM: 18_700.52 },
  { no: 25, client: "KEMAS Selangor", scope: "Supply and deliver camera and its equipment", valueRM: 69_800.0 },
  { no: 26, client: "Telekom Malaysia", scope: "Supply souvenirs and gifts", valueRM: 16_900.56 },
  { no: 27, client: "JPN Selangor", scope: "Supply and deliver fire prevention equipment", valueRM: 1_128_600.3 },
  { no: 28, client: "Jabatan Penjara Malaysia", scope: "Supply and deliver electrical equipment", valueRM: 288_900.36 },
  { no: 29, client: "Syarikat Swasta", scope: "Office cleaning service (6 months)", valueRM: 11_500.2 },
  {
    no: 30,
    client: "Jabatan Latihan Khidmat Negara",
    scope: "Service to supply, pack and deliver promotional items (Exhibition and Media for PLKN and BSKN)",
    valueRM: 48_620.0,
  },
];

function formatRM(n: number) {
  return `RM ${n.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />
      <Hero />

      <Section
        id="about"
        eyebrow="About ZDSB"
        title="Company profile (based on official company information)"
        subtitle="Zara Diversified Sdn Bhd (ZDSB) is a 100% Bumiputera-owned company active in Supply and Services, with additional involvement in halal food production/distribution and as the sole agent for Dr. Kong brand."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="Company Name" value={COMPANY.name} />
              <InfoCard label="Registration No." value={COMPANY.registrationNo} />
              <InfoCard label="Ownership Status" value={COMPANY.ownership} />
              <InfoCard label="Core Business" value={COMPANY.coreBusiness} />
              <InfoCard label="Authorized Capital" value={COMPANY.authorizedCapital} />
              <InfoCard label="Paid-Up Capital" value={COMPANY.paidUpCapital} />
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Incorporation / Establishment note</h3>
              <p className="mt-2 text-sm text-slate-700">
                The company information section states incorporation date as <b>{COMPANY.incorporatedDate}</b>, while another
                section mentions established on <b>{COMPANY.profileNotesEstablished}</b>. Please confirm the date you want to
                display publicly.
              </p>
              <p className="mt-2 text-sm text-slate-700">
                (This message is shown to help you verify; you can remove it after confirming.)
              </p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <Card title="Mission (ZDSB)">
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {MISSION_EN.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </Card>
              <Card title="Vision (ZDSB)">
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {VISION_EN.map((v) => (
                    <li key={v}>• {v}</li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="mt-4">
              <Card title="Company Goals">
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {GOALS_EN.map((g) => (
                    <li key={g}>• {g}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Registered Office</h3>
              <p className="mt-2 text-sm text-slate-700">{COMPANY.registeredAddress}</p>
              <div className="mt-4 text-sm text-slate-700">
                <div>
                  <span className="font-semibold text-slate-900">Tel:</span> {COMPANY.registeredTel}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Fax:</span> {COMPANY.registeredFax}
                </div>
                <div className="mt-2">
                  <span className="font-semibold text-slate-900">Email:</span>{" "}
                  <a className="text-emerald-700 hover:underline" href={`mailto:${COMPANY.email}`}>
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-600">Alternative office contact (also stated)</div>
                <div className="mt-1 text-sm text-slate-700">
                  Tel/Fax: {COMPANY.officeTelAlt}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Branch / Operating Address</h3>
              <p className="mt-2 text-sm text-slate-700">{COMPANY.branchAddress1}</p>
              <p className="mt-2 text-sm text-slate-700">{COMPANY.branchAddress2}</p>
              <div className="mt-4 text-sm text-slate-700">
                <div>
                  <span className="font-semibold text-slate-900">Tel:</span> {COMPANY.branchTel}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Fax:</span> {COMPANY.branchFax}
                </div>
                <div className="mt-2">
                  <span className="font-semibold text-slate-900">Email:</span>{" "}
                  <a className="text-emerald-700 hover:underline" href={`mailto:${COMPANY.email}`}>
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="services"
        eyebrow="Services"
        title="What we do"
        subtitle="Service categories are based on the company profile descriptions."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-lg font-semibold">{s.title}</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {s.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="mt-4 text-xs text-slate-500">{s.sourceNote}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
  <h3 className="text-lg font-semibold">Notes from the profile</h3>
  <ul className="mt-3 space-y-2 text-sm text-slate-700">
    <li>
      • Active in halal food production/distribution with an own production facility mentioned in Puchong, Selangor.
    </li>
    <li>• Sole agent for Dr. Kong brand (footwear and foot-care products).</li>
    <li>
      • Other business types include prosthetics/orthotics, medical equipment and pharmaceuticals, and related hospital
      supplies.
    </li>
  </ul>
</div>
      </Section>

      <Section
        id="track-record"
        eyebrow="Track Record"
        title="Clients & Projects"
        subtitle="Extracted from the project list provided in the document."
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">Selected projects (1–30)</h3>
              <p className="mt-1 text-sm text-slate-700">
                Showing client, scope, and value (RM) exactly as listed.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              Request a Quotation
            </a>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 pr-4 font-semibold">No.</th>
                  <th className="py-3 pr-4 font-semibold">Client</th>
                  <th className="py-3 pr-4 font-semibold">Work / Scope</th>
                  <th className="py-3 pr-4 font-semibold">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROJECTS.map((p) => (
                  <tr key={p.no} className="text-slate-800">
                    <td className="py-3 pr-4 font-semibold">{p.no}</td>
                    <td className="py-3 pr-4">{p.client}</td>
                    <td className="py-3 pr-4">{p.scope}</td>
                    <td className="py-3 pr-4 font-semibold">{formatRM(p.valueRM)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Project list source: “No. Pelanggan dan Kerja-Kerja” (items 1–30). 
          </p>
        </div>
      </Section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Contact ZDSB"
        subtitle="For RFQ / quotation requests, email or submit the form below."
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Email</h3>
              <a className="mt-2 inline-block text-sm font-semibold text-emerald-700 hover:underline" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>

              <div className="mt-6">
                <h3 className="text-lg font-semibold">Registered Address</h3>
                <p className="mt-2 text-sm text-slate-700">{COMPANY.registeredAddress}</p>
                <p className="mt-3 text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Tel:</span> {COMPANY.registeredTel}{" "}
                  <span className="ml-3 font-semibold text-slate-900">Fax:</span> {COMPANY.registeredFax}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold">Branch Address</h3>
                <p className="mt-2 text-sm text-slate-700">{COMPANY.branchAddress1}</p>
                <p className="mt-2 text-sm text-slate-700">{COMPANY.branchAddress2}</p>
                <p className="mt-3 text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Tel:</span> {COMPANY.branchTel}{" "}
                  <span className="ml-3 font-semibold text-slate-900">Fax:</span> {COMPANY.branchFax}
                </p>
              </div>

              <p className="mt-6 text-xs text-slate-500">
                Addresses/contacts are taken from the document. 
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">RFQ Form</h3>
              <p className="mt-2 text-sm text-slate-700">
                
              </p>

              <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                <Field label="Full Name" placeholder="Your name" />
                <Field label="Company / Agency" placeholder="Organization name" />
                <Field label="Email" placeholder="name@company.com" type="email" />
                <Field label="Phone" placeholder="+60..." />
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-900">Message / Requirements</label>
                  <textarea
                    className="h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-emerald-500"
                    placeholder="Item specs, quantity, delivery location, timeline, required documents..."
                  />
                </div>
                <div className="md:col-span-2 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
                  >
                    Submit RFQ
                  </button>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
                  >
                    Email Us
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}

/* ----------------------------- UI Components ----------------------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <span className="text-sm font-bold">{COMPANY.short}</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold">{COMPANY.name}</div>
            <div className="text-xs text-slate-600">{COMPANY.coreBusiness}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-semibold text-slate-700 hover:text-slate-900">
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
        >
          Request Quotation
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="border-b border-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            {COMPANY.ownership} • Procurement-ready
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Supply & Services Partner for Institutional and Corporate Needs
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700">
            {COMPANY.name} ({COMPANY.short}) supports multi-sector procurement through supply and services.
            The company profile also highlights halal food production/distribution and sole agency for Dr. Kong brand.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#track-record"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              View Track Record
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
            >
              Contact / RFQ
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <MiniKpi title="Registration No." value={COMPANY.registrationNo} />
            <MiniKpi title="Core Business" value={COMPANY.coreBusiness} />
            <MiniKpi title="Email" value={COMPANY.email} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Quick Contact</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div>
                <div className="text-xs font-semibold text-slate-600">Registered Tel</div>
                <div className="font-semibold text-slate-900">{COMPANY.registeredTel}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-600">Branch Tel</div>
                <div className="font-semibold text-slate-900">{COMPANY.branchTel}</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-600">Email</div>
                <a className="font-semibold text-emerald-700 hover:underline" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-white p-4">
              <div className="text-xs font-semibold text-slate-600">Registered Address</div>
              <div className="mt-1 text-sm text-slate-700">{COMPANY.registeredAddress}</div>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Contact details shown are from the company document. 
          </p>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
        {subtitle ? <p className="mt-3 max-w-3xl text-base text-slate-700">{subtitle}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm leading-6 text-slate-700">{children}</div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-semibold text-slate-600">{label}</div>
      <div className="mt-1 text-sm font-bold text-slate-900">{value}</div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-900">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-emerald-500"
      />
    </div>
  );
}

function MiniKpi({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-semibold text-slate-600">{title}</div>
      <div className="mt-1 text-sm font-bold text-slate-900 break-all">{value}</div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-base font-bold">{COMPANY.name}</div>
            <div className="mt-2 text-sm text-slate-300">
              {COMPANY.coreBusiness} • {COMPANY.ownership}
            </div>
            <div className="mt-3 text-xs text-slate-400">Registration No.: {COMPANY.registrationNo}</div>
          </div>

          <div>
            <div className="text-sm font-semibold">Navigation</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a className="hover:underline" href={n.href}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">Contact</div>
            <div className="mt-3 text-sm text-slate-300">
              <div className="font-semibold text-slate-200">Email</div>
              <a className="hover:underline" href={`mailto:${COMPANY.email}`}>
                {COMPANY.email}
              </a>

              <div className="mt-4 font-semibold text-slate-200">Registered Tel</div>
              <div>{COMPANY.registeredTel}</div>

              <div className="mt-4 font-semibold text-slate-200">Branch Tel</div>
              <div>{COMPANY.branchTel}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}