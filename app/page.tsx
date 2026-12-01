"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

/* ---------- CV mock card (swap for real template previews later) ---------- */
function Cv({ gold = true, r = 0 }: { gold?: boolean; r?: number }) {
  const bar = gold ? "bg-gold" : "bg-neutral-400";
  const line = gold ? "bg-gold/30" : "bg-neutral-300";
  return (
    <div
      dir="ltr"
      style={{ ["--r" as any]: `${r}deg`, transform: `rotate(${r}deg)` }}
      className={`aspect-[3/4] w-full rounded-[3px] p-4 shadow-[0_18px_40px_rgba(0,0,0,.6)] ${
        gold ? "bg-[#0d0c0a] border border-gold/60" : "bg-white"
      }`}
    >
      <div className={`h-3 w-2/3 ${bar}`} />
      <div className={`mt-1.5 h-1.5 w-1/3 ${line}`} />
      {gold && <div className="my-3 h-px bg-gold/50" />}
      {[0, 1, 2].map((i) => (
        <div key={i} className={gold ? "mt-4" : "mt-2"}>
          <div className={`h-1.5 w-1/4 ${bar}`} />
          {[...Array(gold ? 3 : 5)].map((_, j) => (
            <div key={j} className={`mt-1.5 h-1 ${line}`} style={{ width: `${92 - j * 9}%` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- Before / After slider ---------- */
function Slider() {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(50);
  const move = (x: number) => {
    const b = box.current!.getBoundingClientRect();
    setP(Math.min(96, Math.max(4, ((x - b.left) / b.width) * 100)));
  };
  return (
    <div
      ref={box}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label="قارن قبل وبعد"
      aria-valuenow={Math.round(p)}
      aria-valuemin={0}
      aria-valuemax={100}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setP((v) => Math.max(4, v - 4));
        if (e.key === "ArrowRight") setP((v) => Math.min(96, v + 4));
      }}
      className="relative mx-auto max-w-sm select-none overflow-hidden border border-gold/40 bg-lift p-6 [touch-action:pan-y]"
    >
      <div className="mx-auto w-56"><Cv /></div>
      <div className="absolute inset-0 bg-neutral-200 p-6" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}>
        <div className="mx-auto w-56"><Cv gold={false} /></div>
      </div>
      <span className="absolute left-3 top-2 font-body text-xs text-neutral-600">قبل</span>
      <span className="absolute right-3 top-2 font-head text-xs text-gold">ALTIMA</span>
      <div className="absolute inset-y-0 w-px bg-shine" style={{ left: `${p}%` }}>
        <div className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-shine bg-ink text-sm text-shine">⇄</div>
      </div>
    </div>
  );
}

/* ---------- Sticky CTA: shows after Hero, hides at final CTA ---------- */
function Sticky() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const s = { hero: false, end: false };
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.target.id === "hero") s.hero = e.isIntersecting;
        else s.end = e.isIntersecting;
        setShow(!s.hero && !s.end);
      })
    );
    ["hero", "final"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 bg-ink/95 px-4 pt-3 transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "max(.75rem, env(safe-area-inset-bottom))" }}
    >
      <a href="/checkout" className="btn">اطلب الآن — 249 ر.س</a>
    </div>
  );
}

/* ---------- Gold smoke: light canvas stand-in (swap for WebGL Fluid later) ---------- */
function Smoke() {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = c.current!;
    const x = cv.getContext("2d")!;
    const nav: any = navigator;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData || (nav.hardwareConcurrency || 4) < 4) return;
    cv.width = 180;
    cv.height = 320;
    let t = 0, id = 0, on = true;
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
    io.observe(cv);
    const draw = () => {
      id = requestAnimationFrame(draw);
      if (!on) return;
      t += 0.004;
      x.clearRect(0, 0, 180, 320);
      for (let i = 0; i < 6; i++) {
        const px = 90 + Math.sin(t * (1 + i * 0.3) + i) * 70;
        const py = 160 + Math.cos(t * (0.8 + i * 0.2) + i * 2) * 120;
        const g = x.createRadialGradient(px, py, 0, px, py, 70);
        g.addColorStop(0, "rgba(212,175,55,.22)");
        g.addColorStop(1, "rgba(212,175,55,0)");
        x.fillStyle = g;
        x.fillRect(0, 0, 180, 320);
      }
    };
    const idle = (window as any).requestIdleCallback || ((f: any) => setTimeout(f, 600));
    idle(() => { cv.style.opacity = "1"; draw(); });
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, []);
  return <canvas ref={c} aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-0 blur-xl transition-opacity duration-[2500ms]" />;
}

/* ---------- Content ---------- */
const faq = [
  ["كيف أستلم الملفات؟", "الرابط يوصلك على الإيميل اللي تحطه في صفحة الدفع، مباشرة بعد ما تكمل الدفع. إذا ما شفته، دور في Spam أو Junk."],
  ["أقدر أعدل من الجوال؟", "إي، تفتحها بتطبيق Word أو Google Docs وتعدل. للتعديل الطويل الكمبيوتر أريح، بس مو شرط."],
  ["القوالب تنفع لبوابات التوظيف والـ ATS؟", "القوالب مرتبة وواضحة وتنقرأ بسهولة. لو البوابة صارمة، صدّر نسخة PDF أو Word بسيطة من نفس القالب قبل ما ترفعها."],
  ["فيه استرجاع؟", "لا. هذا منتج رقمي يوصلك فوراً، فما فيه استرجاع بعد الشراء. شوف المعاينات فوق قبل ما تطلب."],
];
const facts = [["15", "قالب تنفيذي"], ["عربي + English", "كل قالب بلغتين"], ["Word", "تعدله بسهولة"], ["5 دقايق", "وتصير جاهز"]];
const jsonLd = [
  { "@context": "https://schema.org", "@type": "Product", name: "ALTIMA STORE - 15 قالب سيرة ذاتية تنفيذية", description: "15 قالب CV احترافي Word عربي + انجليزي", offers: { "@type": "Offer", price: "249", priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://altima-store.vercel.app" } },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

/* ---------- Page ---------- */
export default function Page() {
  return (
    <main className="overflow-x-clip pb-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section id="hero" className="relative isolate flex min-h-[100svh] flex-col items-center px-5 pt-14 text-center">
        <Smoke />
        {[8, 22, 35, 50, 64, 78, 90].map((l, i) => (
          <span key={l} className="dust" style={{ left: `${l}%`, bottom: `${(i * 13) % 30}%`, animationDelay: `${i * 1.7}s` }} />
        ))}
        <div className="rule w-24" />
        <p className="sweep mt-5 font-display text-4xl tracking-[.28em]" dir="ltr">ALTIMA STORE</p>
        <h1 className="mt-6 max-w-xs text-3xl">سيرتك التنفيذية تستاهل تكون ذهبية</h1>
        <p className="mt-3 text-white">15 قالب سيرة ذاتية تنفيذية — 249 ر.س</p>
        <a href="/checkout" className="btn mt-6 w-full max-w-xs">اطلب الآن — 249 ر.س</a>
        <div className="relative mt-12 h-64 w-full max-w-xs">
          {([[-12, "-left-2 top-6 w-32"], [10, "-right-2 top-6 w-32"], [-3, "left-1/2 top-0 w-40 -translate-x-1/2"]] as [number, string][]).map(([r, pos], i) => (
            <div key={i} className={`float absolute ${pos}`} style={{ animationDelay: `${i * 1.3}s` }}>
              <Cv r={r} />
            </div>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <section className="px-5 py-20">
        <h2 className="text-center text-2xl">قالب سيرة ذاتية</h2>
        <p className="mb-8 mt-2 text-center">نفس المعلومات... بس شكل ثاني. اسحب وشوف الفرق.</p>
        <Slider />
      </section>

      {/* What's inside */}
      <section className="bg-lift px-5 py-20">
        <h2 className="text-center text-2xl">سيرة ذاتية تنفيذية</h2>
        <dl className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-px bg-gold/30">
          {facts.map(([a, b]) => (
            <div key={a} className="bg-lift px-3 py-6 text-center">
              <dt className="font-head text-xl text-gold">{a}</dt>
              <dd className="mt-1 text-sm">{b}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-16 text-center text-xl">قالب CV احترافي</h2>
        <p className="mt-2 text-center">يخليك تبرز للوظائف القيادية.</p>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="w-40 shrink-0 snap-center"><Cv /></div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-5 py-20">
        <h2 className="text-center text-2xl">سيرة ذاتية Word</h2>
        <div className="mx-auto mt-8 max-w-sm border border-gold/60 p-7 text-center shadow-[0_0_60px_rgba(212,175,55,.08)]">
          <p className="font-head text-gold">الباقة الكاملة</p>
          <p className="mt-3">
            <span className="font-head text-5xl text-gold">249 ر.س</span>{" "}
            <s className="mr-2 text-neutral-500">499 ر.س</s>
          </p>
          <p className="mt-1 text-sm">وفّر 250 ر.س</p>
          <ul className="my-6 space-y-2 text-right">
            {["15 قالب سيرة ذاتية تنفيذية", "عربي + English", "ملفات Word جاهزة للتعديل", "الرابط يوصلك على إيميلك بعد الدفع"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Check size={18} strokeWidth={1.5} className="shrink-0 text-gold" />
                {t}
              </li>
            ))}
          </ul>
          <a href="/checkout" className="btn">اطلب الآن — 249 ر.س</a>
          <p className="mt-3 text-sm">منتج رقمي، ما فيه استرجاع بعد الشراء.</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
            {["Mada", "Apple Pay", "STC Pay", "Visa"].map((p) => (
              <li key={p} className="border border-gold/40 px-3 py-1" dir="ltr">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-20">
        <h2 className="mb-6 text-center text-2xl">أسئلة قبل ما تطلب</h2>
        <div className="mx-auto max-w-md divide-y divide-gold/30 border-y border-gold/30">
          {faq.map(([q, a]) => (
            <details key={q} name="faq" className="py-4">
              <summary className="flex items-center justify-between gap-4 font-head text-white">
                {q}
                <span className="plus text-xl text-gold transition-transform">+</span>
              </summary>
              <p className="mt-3">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section id="final" className="relative isolate bg-lift px-5 py-24 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,.14),transparent_60%)]" />
        <div className="rule mx-auto w-24" />
        <h2 className="mt-6 text-3xl">سيرتك الجاية تبدأ من هنا</h2>
        <p className="mt-3">
          <span className="font-head text-2xl text-gold">249 ر.س</span>{" "}
          <s className="mr-2 text-neutral-500">499 ر.س</s>
        </p>
        <a href="/checkout" className="btn mx-auto mt-6 max-w-xs">اطلب الآن — 249 ر.س</a>
      </section>

      {/* Footer */}
      <footer className="px-5 pb-28 pt-10 text-center">
        <p className="font-display text-xl tracking-[.28em] text-gold" dir="ltr">ALTIMA STORE</p>
        <div className="rule mx-auto my-4 w-40" />
        <p className="text-sm" dir="ltr">altima-store.vercel.app</p>
      </footer>

      <Sticky />
    </main>
  );
}
