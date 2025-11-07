"use client";

import { useMemo } from "react";

const PHONE = "+966501234567"; // Replace with your business number
const WHATSAPP = "966501234567"; // WhatsApp in international format without +

export default function Page() {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Riyadh Curtains | ?????? ?????",
      image: "https://agentic-3a9d4893.vercel.app/og-image.png",
      url: "https://agentic-3a9d4893.vercel.app",
      telephone: PHONE,
      areaServed: {
        "@type": "City",
        name: "Riyadh",
        addressCountry: "SA"
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Riyadh",
        addressCountry: "SA"
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday"
          ],
          opens: "09:00",
          closes: "21:00"
        }
      ],
      sameAs: [
        "https://wa.me/" + WHATSAPP
      ]
    }),
    []
  );

  const handleTrack = (label: string) => {
    // Basic client-side tracking fallback
    try {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({ event: "cta_click", label });
    } catch {}
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.25),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(245,158,11,0.2),transparent_35%)]" />
        <div className="container-max pt-20 pb-16 relative">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block mb-3 text-sm tracking-widest text-white/70">
                ??????, ???? ???
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                ????? ? ?????? ???? ?????? ?????
                <span className="text-accent"> | ???????</span>
              </h1>
              <p className="mt-4 text-white/80 text-lg">
                ???? ??????, ?????????? ?????????, ????? ???????? ? ???????
                ?????????? ??????????, ??????, ???????? ??????????? ?????? ?????
              </p>
              <div className="mt-6 flex gap-3 flex-wrap">
                <a
                  href={`tel:${PHONE}`}
                  onClick={() => handleTrack("call_now")}
                  className="btn btn-primary"
                >
                  ???? ?? ????
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  onClick={() => handleTrack("whatsapp")}
                  className="btn btn-accent"
                >
                  WhatsApp ??? ???
                </a>
              </div>
              <ul className="mt-6 grid sm:grid-cols-2 gap-2 text-white/80">
                <li className="card">???? ????-????? ? ??????</li>
                <li className="card">?-? ????? ????? ????????</li>
                <li className="card">????????/??????? ??????? ??????</li>
                <li className="card">??????????????? ????? ? ???????</li>
              </ul>
            </div>
            <div>
              <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5" />
              <p className="text-sm text-white/60 mt-3">
                ????? ????????? ? ??????? ???? ????? ????? ??????? ????
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-max py-16">
        <h2 className="text-2xl md:text-3xl font-bold">??? ?????? ???? ??????</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="card">
            <h3 className="font-semibold text-lg">??????-?????? ???????</h3>
            <p className="text-white/80 mt-2">
              ???????? ??????? ??????? ????? ????????Olaya, Malaz, Al
              Yasmine, Al Nakheel, ????????
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-lg">????? ? ?????????? ????</h3>
            <p className="text-white/80 mt-2">
              ??????????, ??????, ???????, ???-????????????? ????? ????????
              ?????? ????????
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-lg">?????? ?????????</h3>
            <p className="text-white/80 mt-2">
              ???????? ?? ??????? ?????? ??-?? ?????? ????? ????????
            </p>
          </div>
        </div>
      </section>

      <section className="container-max pb-16">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="card">
            <h3 className="font-semibold text-lg">???? ?? ????</h3>
            <p className="text-white/80 mt-2">???? ????????? ? ????</p>
            <div className="mt-4 flex gap-3">
              <a
                href={`tel:${PHONE}`}
                onClick={() => handleTrack("call_footer")}
                className="btn btn-primary"
              >
                {PHONE}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                onClick={() => handleTrack("wa_footer")}
                className="btn btn-accent"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <iframe
              title="Riyadh Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d362570.1573372781!2d46.472911!3d24.7241506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2efe24e0c3b3a7%3A0x287fe7b9a52f2ebf!2sRiyadh!5e0!3m2!1sen!2ssa!4v1700000000000"
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="container-max pb-12 text-white/60 text-sm">
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p>? {new Date().getFullYear()} Riyadh Curtains</p>
          <p>
            ??????? ?????? ????? | ?????-????-?????? ??????? | ???? WhatsApp ? ??
          </p>
        </div>
      </footer>
    </main>
  );
}
