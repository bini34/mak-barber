"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HAIRCUTS, BARBERS, TIME_SLOTS, SHOP_INFO, type Haircut, type Barber } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

function formatDateShort(d: Date): string {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

// ── Step progress indicator ───────────────────────────────────────────────────

function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-0 w-full max-w-sm mx-auto mb-12">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-sans text-xs font-semibold transition-all duration-400"
            style={{
              background: i < current ? "#C9A14A" : i === current ? "#1A1A1A" : "#EDE8DC",
              color:      i <= current ? "#F7F3EC" : "#8A8275",
              transform:  i === current ? "scale(1.2)" : "scale(1)",
            }}
          >
            {i < current ? "✓" : i + 1}
          </div>
          {i < total - 1 && (
            <div
              className="h-px flex-1 transition-all duration-500"
              style={{ background: i < current ? "#C9A14A" : "#D4CCBC" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Step 1: Choose haircut ────────────────────────────────────────────────────

function Step1({ selected, onSelect }: { selected: Haircut | null; onSelect: (h: Haircut) => void }) {
  return (
    <div className="step-enter">
      <h3 className="font-display text-charcoal text-center mb-2" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
        CHOOSE YOUR SERVICE
      </h3>
      <p className="font-sans text-warm-gray text-center text-sm mb-10">Select the service you&apos;d like to book</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {HAIRCUTS.map((haircut) => (
          <button
            key={haircut.id}
            onClick={() => onSelect(haircut)}
            data-cursor="Select"
            className={`text-left rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-none group ${
              selected?.id === haircut.id
                ? "border-gold shadow-lg shadow-gold/20 scale-[1.02]"
                : "border-transparent hover:border-gold/40"
            }`}
            style={{ background: selected?.id === haircut.id ? "#1A1A1A" : "#EDE8DC" }}
          >
            {/* Service image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={haircut.image}
                alt={haircut.name}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-400 group-hover:scale-105"
              />
            </div>
            {/* Info */}
            <div className="p-4">
              <p className={`font-display text-xl leading-none mb-1 ${selected?.id === haircut.id ? "text-cream" : "text-charcoal"}`}>
                {haircut.name}
              </p>
              <p className={`font-sans text-xs leading-relaxed mb-3 ${selected?.id === haircut.id ? "text-cream/60" : "text-warm-gray"}`}>
                {haircut.description}
              </p>
              <div className="flex items-center justify-between">
                <span className={`font-display text-2xl ${selected?.id === haircut.id ? "text-gold" : "text-charcoal"}`}>
                  ${haircut.price}
                </span>
                <span className={`font-sans text-xs tracking-wider ${selected?.id === haircut.id ? "text-gold/70" : "text-warm-gray"}`}>
                  {haircut.duration}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Step 2: Select barber ─────────────────────────────────────────────────────

function Step2({
  selected, onSelect, haircutId,
}: { selected: Barber | null; onSelect: (b: Barber) => void; haircutId: number }) {
  const available = BARBERS.filter((b) => b.specialtyIds.includes(haircutId));

  return (
    <div className="step-enter">
      <h3 className="font-display text-charcoal text-center mb-2" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
        SELECT YOUR BARBER
      </h3>
      <p className="font-sans text-warm-gray text-center text-sm mb-10">
        {available.length} barber{available.length !== 1 ? "s" : ""} available for this service
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {available.map((barber) => (
          <button
            key={barber.id}
            onClick={() => onSelect(barber)}
            data-cursor="Choose"
            className={`rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-none group text-left ${
              selected?.id === barber.id
                ? "border-gold shadow-lg shadow-gold/20 scale-[1.02]"
                : "border-transparent hover:border-gold/40"
            }`}
            style={{ background: selected?.id === barber.id ? "#1A1A1A" : "#EDE8DC" }}
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={barber.photo}
                alt={barber.name}
                fill
                sizes="33vw"
                className="object-cover transition-transform duration-400 group-hover:scale-105"
              />
              {selected?.id === barber.id && (
                <div className="absolute inset-0 bg-gold/20 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-cream text-xl">
                    ✓
                  </div>
                </div>
              )}
            </div>
            <div className="p-4">
              <p className={`font-display text-2xl leading-none mb-1 ${selected?.id === barber.id ? "text-cream" : "text-charcoal"}`}>
                {barber.name}
              </p>
              <p className={`font-sans text-xs tracking-widest uppercase mb-2 ${selected?.id === barber.id ? "text-gold" : "text-gold"}`}>
                {barber.role}
              </p>
              <p className={`font-sans text-xs leading-relaxed ${selected?.id === barber.id ? "text-cream/60" : "text-warm-gray"}`}>
                Specialty: {barber.specialty}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Step 3: Pick date & time ──────────────────────────────────────────────────

function Step3({
  selectedDate, selectedTime,
  onDateSelect, onTimeSelect,
}: {
  selectedDate: Date | null;
  selectedTime: string | null;
  onDateSelect: (d: Date) => void;
  onTimeSelect: (t: string) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear]   = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const daysInMonth   = getDaysInMonth(viewYear, viewMonth);
  const firstWeekday  = getFirstDayOfMonth(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  };

  const isDisabled = (d: number) => {
    const date = new Date(viewYear, viewMonth, d);
    const isSunday = date.getDay() === 0;
    return date < today || isSunday;
  };

  const isSelected = (d: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === d &&
      selectedDate.getMonth() === viewMonth &&
      selectedDate.getFullYear() === viewYear
    );
  };

  const isToday = (d: number) =>
    today.getDate() === d &&
    today.getMonth() === viewMonth &&
    today.getFullYear() === viewYear;

  return (
    <div className="step-enter">
      <h3 className="font-display text-charcoal text-center mb-2" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
        PICK YOUR TIME
      </h3>
      <p className="font-sans text-warm-gray text-center text-sm mb-10">
        Sundays we rest. All other days — we&apos;re ready.
      </p>

      <div className="grid lg:grid-cols-2 gap-10 max-w-3xl mx-auto">

        {/* Calendar */}
        <div className="bg-beige rounded-2xl p-6">
          {/* Month nav */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} aria-label="Previous month"
              className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-charcoal hover:bg-gold hover:text-cream transition-colors cursor-none">
              ‹
            </button>
            <p className="font-display text-xl text-charcoal">
              {MONTHS[viewMonth]} {viewYear}
            </p>
            <button onClick={nextMonth} aria-label="Next month"
              className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-charcoal hover:bg-gold hover:text-cream transition-colors cursor-none">
              ›
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map((d) => (
              <div key={d} className="text-center font-sans text-xs text-warm-gray py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Leading empty cells */}
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`e-${i}`} />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const d = i + 1;
              const disabled = isDisabled(d);
              const sel = isSelected(d);
              const tod = isToday(d);

              return (
                <button
                  key={d}
                  disabled={disabled}
                  onClick={() => onDateSelect(new Date(viewYear, viewMonth, d))}
                  aria-label={`${MONTHS[viewMonth]} ${d}`}
                  aria-pressed={sel}
                  className={`aspect-square rounded-full text-xs font-sans transition-all duration-200 cursor-none ${
                    sel
                      ? "bg-gold text-cream font-semibold"
                      : disabled
                      ? "text-charcoal/20 cursor-not-allowed"
                      : tod
                      ? "bg-charcoal/10 text-charcoal font-semibold hover:bg-gold/20"
                      : "text-charcoal hover:bg-gold/20"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div>
          <p className="font-sans text-xs text-warm-gray tracking-widest uppercase mb-4">
            {selectedDate ? formatDateShort(selectedDate) : "Select a date first"}
          </p>

          {selectedDate ? (
            <div className="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#C9A14A #EDE8DC" }}>
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  onClick={() => onTimeSelect(slot)}
                  aria-pressed={selectedTime === slot}
                  className={`py-2 px-1 rounded-lg font-sans text-xs transition-all duration-200 cursor-none ${
                    selectedTime === slot
                      ? "bg-gold text-cream font-semibold shadow-md"
                      : "bg-beige text-charcoal hover:bg-gold/20"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center bg-beige rounded-xl">
              <p className="font-sans text-sm text-warm-gray/60">← Choose a date</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

// ── Step 4: Confirm ───────────────────────────────────────────────────────────

function Step4({
  haircut, barber, date, time, onConfirm,
}: {
  haircut: Haircut; barber: Barber; date: Date; time: string; onConfirm: () => void;
}) {
  const message = encodeURIComponent(
    `Hello MAK Barber Shop! 👋\n\n` +
    `I'd like to book an appointment:\n\n` +
    `✂️  Service: ${haircut.name} ($${haircut.price} · ${haircut.duration})\n` +
    `👤  Barber: ${barber.name}\n` +
    `📅  Date: ${formatDate(date)}\n` +
    `⏰  Time: ${time}\n\n` +
    `My name is ___. Please confirm my booking. Thank you!`
  );

  const whatsappUrl = `https://wa.me/${SHOP_INFO.phone.replace(/\D/g, "")}?text=${message}`;

  const summaryItems = [
    { label: "Service",  value: `${haircut.name} · $${haircut.price}` },
    { label: "Duration", value: haircut.duration },
    { label: "Barber",   value: `${barber.name} — ${barber.role}` },
    { label: "Date",     value: formatDate(date) },
    { label: "Time",     value: time },
  ];

  return (
    <div className="step-enter max-w-lg mx-auto text-center">
      <div className="text-5xl mb-4" aria-hidden="true">✂️</div>
      <h3 className="font-display text-charcoal mb-2" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
        ALL SET!
      </h3>
      <p className="font-sans text-warm-gray text-sm mb-10">
        Review your booking details below, then tap &ldquo;Confirm via WhatsApp&rdquo; to send us your appointment request.
      </p>

      {/* Summary card */}
      <div className="bg-beige rounded-2xl p-6 text-left mb-8">
        <ul className="space-y-4">
          {summaryItems.map(({ label, value }) => (
            <li key={label} className="flex items-start justify-between gap-4">
              <span className="font-sans text-xs text-warm-gray tracking-widest uppercase whitespace-nowrap">
                {label}
              </span>
              <span className="font-sans text-sm text-charcoal font-medium text-right">
                {value}
              </span>
            </li>
          ))}
        </ul>

        {/* Gold divider */}
        <div className="h-px bg-gold/20 my-5" />

        <div className="flex items-center justify-between">
          <span className="font-sans text-xs text-warm-gray uppercase tracking-widest">Total</span>
          <span className="font-display text-3xl text-gold">${haircut.price}</span>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Book"
        onClick={onConfirm}
        className="magnetic-btn flex items-center justify-center gap-3 w-full py-4 px-6 rounded-full font-sans text-sm font-semibold tracking-wider text-cream transition-shadow duration-300 hover:shadow-2xl hover:shadow-gold/30"
        style={{ background: "#25D366" }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Confirm via WhatsApp
      </a>

      <p className="font-sans text-xs text-warm-gray/60 mt-4">
        This opens WhatsApp with your booking pre-filled. We&apos;ll confirm availability within 1 hour.
      </p>
    </div>
  );
}

// ── Main Appointment component ────────────────────────────────────────────────

export default function Appointment() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  const [step,     setStep]     = useState(0);
  const [haircut,  setHaircut]  = useState<Haircut | null>(null);
  const [barber,   setBarber]   = useState<Barber  | null>(null);
  const [date,     setDate]     = useState<Date    | null>(null);
  const [time,     setTime]     = useState<string  | null>(null);
  const [booked,   setBooked]   = useState(false);

  const canAdvance = useCallback(() => {
    if (step === 0) return !!haircut;
    if (step === 1) return !!barber;
    if (step === 2) return !!date && !!time;
    return true;
  }, [step, haircut, barber, date, time]);

  const advance = () => { if (canAdvance()) setStep((s) => s + 1); };
  const back    = () => setStep((s) => Math.max(0, s - 1));

  const reset = () => {
    setStep(0); setHaircut(null); setBarber(null);
    setDate(null); setTime(null); setBooked(false);
  };

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([labelRef.current, titleRef.current], {
        y: 20, opacity: 0, stagger: 0.15, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Scroll to section top when step changes
  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const STEP_LABELS = ["Service", "Barber", "Date & Time", "Confirm"];

  return (
    <section
      ref={sectionRef}
      id="appointment"
      className="py-28 md:py-36 bg-cream overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-16 max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-16">
          <p ref={labelRef} className="section-label mb-4">
            Book Online
          </p>
          <h2
            ref={titleRef}
            className="font-display text-charcoal leading-none"
            style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
          >
            YOUR APPOINTMENT
          </h2>
        </div>

        {/* Step progress */}
        <StepProgress current={step} total={4} />

        {/* Step label row */}
        <div className="flex justify-between max-w-sm mx-auto mb-12">
          {STEP_LABELS.map((label, i) => (
            <span
              key={label}
              className={`font-sans text-xs transition-colors ${
                i === step ? "text-charcoal font-semibold" : i < step ? "text-gold" : "text-warm-gray/50"
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Step content */}
        <div className="min-h-[400px]">
          {step === 0 && (
            <Step1
              key="step1"
              selected={haircut}
              onSelect={(h) => { setHaircut(h); setBarber(null); }}
            />
          )}
          {step === 1 && haircut && (
            <Step2
              key="step2"
              selected={barber}
              onSelect={(b) => setBarber(b)}
              haircutId={haircut.id}
            />
          )}
          {step === 2 && (
            <Step3
              key="step3"
              selectedDate={date}
              selectedTime={time}
              onDateSelect={(d) => { setDate(d); setTime(null); }}
              onTimeSelect={setTime}
            />
          )}
          {step === 3 && haircut && barber && date && time && !booked && (
            <Step4
              key="step4"
              haircut={haircut}
              barber={barber}
              date={date}
              time={time}
              onConfirm={() => setBooked(true)}
            />
          )}
          {booked && (
            <div className="step-enter text-center py-16">
              <div className="text-6xl mb-6" aria-hidden="true">🎉</div>
              <h3 className="font-display text-4xl text-charcoal mb-4">Request Sent!</h3>
              <p className="font-sans text-warm-gray mb-8">
                We&apos;ve received your booking request via WhatsApp. We&apos;ll confirm your slot shortly.
              </p>
              <button onClick={reset} className="magnetic-btn btn-primary">
                Book Another
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        {!booked && (
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-beige">
            <button
              onClick={back}
              disabled={step === 0}
              className={`font-sans text-sm tracking-wider transition-all ${
                step === 0
                  ? "text-warm-gray/30 cursor-not-allowed"
                  : "text-charcoal hover:text-gold cursor-none"
              }`}
            >
              ← Back
            </button>

            {step < 3 && (
              <button
                onClick={advance}
                disabled={!canAdvance()}
                data-cursor="Next"
                className={`magnetic-btn transition-all duration-300 ${
                  canAdvance()
                    ? "btn-primary"
                    : "btn-primary opacity-30 cursor-not-allowed pointer-events-none"
                }`}
              >
                {step === 2 ? "Review Booking →" : "Next Step →"}
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
