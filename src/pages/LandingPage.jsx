import { Link } from 'react-router-dom'

const DISPLAY = "'Bricolage Grotesque', system-ui, sans-serif"
const BODY = "'DM Sans', system-ui, sans-serif"

const FRUIT = ['Apples', 'Pears', 'Avocado', 'Quince', 'Grapes', 'Strawberries', 'Plums', 'Grapefruit', 'Figs', 'Apricots', 'Cherries', 'Lemons', 'Mandarins', 'Pomegranates', 'Nectarines', 'Oranges', 'Peaches']
const VEGETABLES = ['Peppers', 'Tomatoes', 'Cabbage', 'Lettuce', 'Pumpkins', 'Radishes', 'Leafy greens', 'Fresh herbs']

const WHY = [
  { title: 'Full traceability', text: "Every lot is tied to one shipment record, from the supplier's purchase order to the sales invoice." },
  { title: 'Quality assurance', text: 'Fruit is checked before loading and the result stays attached to the order.' },
  { title: 'Cold-chain logistics', text: 'Sea, air and road freight, planned around the produce and the destination port.' },
  { title: 'Complete documents', text: 'Commercial invoice, packing list, phytosanitary certificate and certificate of origin, matching line for line.' },
]

const STEPS = [
  { title: 'Purchase order', ref: 'PO-YYYY-XXXX', done: true },
  { title: 'Sales agreement', ref: 'SO-YYYY-XXXX', done: true },
  { title: 'Commercial invoice', ref: 'generated', done: true },
  { title: 'Legal documentation', ref: 'certificates and origin', done: true },
  { title: 'Delivery', ref: 'tracked', done: false },
]

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 7L6 10L11 4" stroke="#f5f6f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f5f6f0] text-[#10261d]" style={{ fontFamily: BODY }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;500;700&display=swap"
      />

      {/* ── Hero with navigation ── */}
      <div className="bg-[#0b3d2e] text-[#f5f6f0]">
        <div className="max-w-[1200px] mx-auto px-6">
          <nav className="flex flex-wrap items-center justify-between gap-4 py-[22px]">
            <a href="#top" className="font-extrabold text-[22px] tracking-[0.28em]" style={{ fontFamily: DISPLAY }}>
              ORVIA <span className="font-semibold">TROPICAL</span>
            </a>
            <div className="hidden md:flex gap-7 text-[15px] font-medium">
              <a href="https://www.orviatropical.com/en/products" className="hover:text-[#f4b631]">Products</a>
              <a href="https://www.orviatropical.com/en/about-us" className="hover:text-[#f4b631]">About Us</a>
              <a href="#contact" className="hover:text-[#f4b631]">Contact</a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://orviatropical.com"
                className="border-[1.5px] border-[#5f8f7a] font-bold text-sm px-[18px] py-2.5 rounded-full hover:brightness-110"
              >
                orviatropical.com
              </a>
              <Link
                to="/login"
                className="bg-[#f4b631] text-[#10261d] font-bold text-sm px-5 py-3 rounded-full hover:brightness-110"
              >
                Member login
              </Link>
            </div>
          </nav>

          <div id="top" className="flex flex-wrap items-center gap-12 pt-12 pb-16 sm:pt-16 sm:pb-[88px]">
            <div className="flex-[1_1_520px] min-w-0 flex flex-col gap-[26px]">
              <div className="text-[13px] font-bold tracking-[0.18em] uppercase text-[#f4b631]">Orvia Tropical Ltd.</div>
              <h1
                className="m-0 font-extrabold text-[44px] sm:text-[72px] leading-[1.02]"
                style={{ fontFamily: DISPLAY, textWrap: 'balance' }}
              >
                Global agricultural trade, digitally managed.
              </h1>
              <p className="m-0 text-[19px] leading-[1.55] max-w-[560px] text-[#cfe0d6]">
                Orvia Tropical connects growers and importers with full traceability, quality assurance and cold-chain logistics. This is the home of our order platform and the way to our company website.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <a
                  href="https://orviatropical.com"
                  className="bg-[#f4b631] text-[#10261d] font-bold text-base px-7 py-4 rounded-full hover:brightness-110"
                >
                  Visit orviatropical.com
                </a>
                <Link
                  to="/login"
                  className="border-[1.5px] border-[#5f8f7a] text-[#f5f6f0] font-bold text-base px-[26px] py-3.5 rounded-full hover:brightness-110"
                >
                  Login for company members
                </Link>
              </div>
            </div>

            <div className="flex-[1_1_380px] min-w-0 max-w-[480px]">
              <div className="bg-[#f5f6f0] text-[#10261d] rounded-[20px] p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-dashed border-[#b9c8bd] pb-3.5">
                  <div className="font-extrabold text-[22px]" style={{ fontFamily: DISPLAY }}>One record per shipment</div>
                  <span className="bg-[#e3efe7] rounded-full px-3 py-[5px] text-xs font-bold tracking-[0.08em] uppercase text-[#3d6b57]">Example</span>
                </div>
                <div className="flex flex-col gap-4">
                  {STEPS.map(s => (
                    <div key={s.title} className="flex items-center gap-3.5">
                      <span
                        className={`shrink-0 w-[26px] h-[26px] rounded-full flex items-center justify-center ${s.done ? 'bg-[#0b3d2e]' : 'bg-[#f4b631]'}`}
                      >
                        {s.done ? <Check /> : <span className="w-2 h-2 rounded-full bg-[#10261d]" />}
                      </span>
                      <span className="flex-1 min-w-0 font-bold text-base">{s.title}</span>
                      <span className="text-[13px] text-[#3d5a4c] tabular-nums">{s.ref}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-[#0b3d2e] text-[#f5f6f0] rounded-xl px-4 py-3.5 text-sm leading-[1.45]">
                  Purchase, sale, documents and delivery stay linked, so every figure traces back to its source.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Why Orvia ── */}
      <section id="why" className="max-w-[1200px] mx-auto px-6 pt-[88px] pb-6 flex flex-col gap-9">
        <h2
          className="m-0 font-extrabold text-[32px] sm:text-[44px] leading-[1.08] max-w-[640px]"
          style={{ fontFamily: DISPLAY, textWrap: 'balance' }}
        >
          Built for buyers who want it to arrive right
        </h2>
        <div className="flex flex-wrap gap-6">
          {WHY.map(w => (
            <div key={w.title} className="flex-[1_1_240px] min-w-0 flex flex-col gap-2.5 border-t-[3px] border-[#0b3d2e] pt-[18px]">
              <div className="font-bold text-xl">{w.title}</div>
              <div className="text-[15px] leading-[1.55] text-[#3d5a4c]">{w.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="max-w-[1200px] mx-auto px-6 py-[72px] flex flex-wrap gap-6">
        <div className="flex-[1_1_480px] min-w-0 bg-white rounded-[20px] p-8 flex flex-col gap-[18px]">
          <div className="font-extrabold text-[28px]" style={{ fontFamily: DISPLAY }}>Fruit</div>
          <div className="flex flex-wrap gap-2 text-[15px] font-medium">
            {FRUIT.map(f => (
              <span key={f} className="bg-[#e3efe7] rounded-full px-3.5 py-2">{f}</span>
            ))}
          </div>
        </div>
        <div className="flex-[1_1_360px] min-w-0 bg-[#0b3d2e] text-[#f5f6f0] rounded-[20px] p-8 flex flex-col gap-[18px]">
          <div className="font-extrabold text-[28px]" style={{ fontFamily: DISPLAY }}>Vegetables</div>
          <div className="flex flex-wrap gap-2 text-[15px] font-medium">
            {VEGETABLES.map(v => (
              <span key={v} className="bg-[#1c5a45] rounded-full px-3.5 py-2">{v}</span>
            ))}
          </div>
          <a
            href="https://orviatropical.com"
            className="mt-auto self-start font-bold text-[15px] text-[#f4b631] border-b-2 border-[#f4b631]"
          >
            Full range on orviatropical.com
          </a>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="bg-[#0b3d2e] text-[#f5f6f0]">
        <div className="max-w-[1200px] mx-auto px-6 py-20 flex flex-wrap items-center justify-between gap-12">
          <div className="flex-[1_1_420px] min-w-0 flex flex-col gap-4">
            <h2
              className="m-0 font-extrabold text-[32px] sm:text-[44px] leading-[1.08]"
              style={{ fontFamily: DISPLAY, textWrap: 'balance' }}
            >
              Tell us the product, volume and port.
            </h2>
            <p className="m-0 text-[17px] leading-[1.55] text-[#cfe0d6] max-w-[520px]">
              We reply with availability and a price you can compare. Prices, seasons and the full catalogue are on our company website.
            </p>
          </div>
          <div className="flex-[1_1_340px] min-w-0 max-w-[460px] flex flex-col gap-3.5">
            <a
              href="https://wa.me/905305528306"
              className="bg-[#f4b631] text-[#10261d] rounded-2xl px-[22px] py-[18px] flex flex-col gap-0.5 hover:brightness-110"
            >
              <span className="text-xs font-bold tracking-[0.14em] uppercase">WhatsApp</span>
              <span className="text-[22px] font-extrabold tabular-nums">+90 530 552 83 06</span>
            </a>
            <div className="border-[1.5px] border-[#5f8f7a] rounded-2xl px-[22px] py-[18px] flex flex-col gap-0.5">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#f4b631]">Direct line</span>
              <span className="text-[22px] font-extrabold tabular-nums">+90 532 703 55 07</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#082c21] text-[#a9c4b6]">
        <div className="max-w-[1200px] mx-auto px-6 py-9 flex flex-wrap justify-between gap-x-10 gap-y-5 text-sm leading-[1.6]">
          <div className="flex-[1_1_420px] min-w-0">
            <div className="font-bold text-[#f5f6f0]">ORVIA TROPICAL SEBZE MEYVE SAN. VE TİC. LTD. ŞTİ.</div>
            Fener Mah. 1964 Sk. Hacı M Gebizli Sit. D Blok No:6/A No:3, Muratpaşa / Antalya / Türkiye
            <br />
            Tax No: 6481831271 · Antalya Kurumlar V.D.
          </div>
          <div>© {new Date().getFullYear()} · orviaoms.com · orviatropical.com</div>
        </div>
      </footer>
    </div>
  )
}
