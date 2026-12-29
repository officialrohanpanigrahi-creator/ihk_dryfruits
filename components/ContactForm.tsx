"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  buildWhatsAppUrl,
  IHK_BRAND,
  IHK_CONTACT_SUBJECTS,
  WHATSAPP_ORDER_URL,
} from "@/lib/ihk-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface InquiryFormState {
  subject: string;
  fullName: string;
  organization: string;
  city: string;
  pincode: string;
  phone: string;
  email: string;
  message: string;
}

const INITIAL_STATE: InquiryFormState = {
  subject: "",
  fullName: "",
  organization: "",
  city: "Bhubaneswar, Odisha",
  pincode: "",
  phone: "",
  email: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+0-9 ()-]{8,20}$/;

function ValidationErrorBadge({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mt-[6px] flex items-center bg-[#FCEBE8] px-[10px] py-[8px] font-instrument-sans text-[13.5px] text-[#A63A2B]"
    >
      <span>{message}</span>
    </div>
  );
}

export default function ContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const addressRef = useRef<HTMLElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState<InquiryFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          all: "(min-width: 0px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          const blocks = containerRef.current?.querySelectorAll<HTMLElement>(
            "[data-form-reveal]"
          );
          if (blocks && blocks.length > 0 && !reduceMotion) {
            blocks.forEach((el) => {
              gsap.fromTo(
                el,
                { opacity: 0.45, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.35,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 96%",
                    once: true,
                  },
                }
              );
            });
          }

          if (addressRef.current && !reduceMotion) {
            gsap.fromTo(
              addressRef.current,
              { opacity: 0.4, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: addressRef.current,
                  start: "top 96%",
                  once: true,
                },
              }
            );
          }
        }
      );
    },
    { scope: containerRef }
  );

  const updateField = <K extends keyof InquiryFormState>(
    key: K,
    value: InquiryFormState[K]
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (submittedSummary) setSubmittedSummary(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!formState.subject) {
      nextErrors.subject = "Please choose an inquiry category.";
    }
    if (!formState.fullName.trim()) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!formState.phone.trim() || !PHONE_REGEX.test(formState.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!formState.email.trim() || !EMAIL_REGEX.test(formState.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formState.message.trim()) {
      nextErrors.message = "Please describe your dry fruits or gift pack requirement.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedSummary(null);
      return;
    }

    setErrors({});
    setSubmittedSummary(
      `Thank you, ${formState.fullName}. Your ${formState.subject.toLowerCase()} has been logged for our Chandrasekharpur team. For immediate dispatch, reach us at ${IHK_BRAND.phoneDisplay}.`
    );
    setFormState(INITIAL_STATE);
  };

  const labelClass = (field: keyof InquiryFormState) =>
    `font-nord block text-[11px] font-semibold uppercase tracking-[0.14em] mb-[8px] ${
      errors[field] ? "text-[#A63A2B]" : "text-[#1C140D]"
    }`;

  const fieldClass = (field: keyof InquiryFormState) =>
    `w-full rounded-none border bg-[#F2ECE1] p-[15px] font-instrument-sans text-[15.5px] text-[#1C140D] transition-colors focus:outline-none focus:border-[#C88A2E] ${
      errors[field] ? "border-[#A63A2B]" : "border-[#E4D9C8]"
    }`;

  const whatsappDirectPrefill = buildWhatsAppUrl(
    `Namaste IHK Dryfruits! Inquiry Type: ${formState.subject || "Retail/Bulk Order"}. City: ${formState.city}.`
  );

  return (
    <div
      ref={containerRef}
      className="mx-auto mt-[42px] w-full max-w-[782px] max-[830px]:px-[16px] pb-[72px]"
    >
      {/* Structured Multi-Column Retail & Bulk Inquiry Form */}
      <form
        id="ihk_contact_form"
        noValidate
        onSubmit={handleSubmit}
        data-testid="ihk-contact-form"
        className="flex w-full flex-col gap-[24px]"
      >
        {/* Row 1: Subject */}
        <div data-form-reveal>
          <label htmlFor="ihk_subject" className={labelClass("subject")}>
            Inquiry Category <span className="text-[#A63A2B]">*</span>
          </label>
          <select
            id="ihk_subject"
            value={formState.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            className={`${fieldClass("subject")} h-[54px] cursor-pointer`}
          >
            <option value="">Select retail, gift hamper, or wholesale topic...</option>
            {IHK_CONTACT_SUBJECTS.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
          <ValidationErrorBadge message={errors.subject} />
        </div>

        {/* Row 2: Name & Organization */}
        <div
          data-form-reveal
          className="grid grid-cols-1 min-[640px]:grid-cols-2 gap-[20px]"
        >
          <div>
            <label htmlFor="ihk_name" className={labelClass("fullName")}>
              Full Name <span className="text-[#A63A2B]">*</span>
            </label>
            <input
              id="ihk_name"
              type="text"
              placeholder="Your full name"
              value={formState.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={`${fieldClass("fullName")} h-[54px]`}
            />
            <ValidationErrorBadge message={errors.fullName} />
          </div>

          <div>
            <label htmlFor="ihk_org" className={labelClass("organization")}>
              Company or Occasion (Optional)
            </label>
            <input
              id="ihk_org"
              type="text"
              placeholder="Corporate gifting, wedding, or household"
              value={formState.organization}
              onChange={(e) => updateField("organization", e.target.value)}
              className={`${fieldClass("organization")} h-[54px]`}
            />
          </div>
        </div>

        {/* Row 3: City & PIN Code */}
        <div
          data-form-reveal
          className="grid grid-cols-1 min-[640px]:grid-cols-2 gap-[20px]"
        >
          <div>
            <label htmlFor="ihk_city" className={labelClass("city")}>
              City & State
            </label>
            <input
              id="ihk_city"
              type="text"
              value={formState.city}
              onChange={(e) => updateField("city", e.target.value)}
              className={`${fieldClass("city")} h-[54px]`}
            />
          </div>

          <div>
            <label htmlFor="ihk_pincode" className={labelClass("pincode")}>
              Delivery PIN Code (Optional)
            </label>
            <input
              id="ihk_pincode"
              type="text"
              maxLength={10}
              placeholder="e.g. 751016"
              value={formState.pincode}
              onChange={(e) => updateField("pincode", e.target.value)}
              className={`${fieldClass("pincode")} h-[54px]`}
            />
          </div>
        </div>

        {/* Row 4: Phone & Email */}
        <div
          data-form-reveal
          className="grid grid-cols-1 min-[640px]:grid-cols-2 gap-[20px]"
        >
          <div>
            <label htmlFor="ihk_phone" className={labelClass("phone")}>
              Phone / WhatsApp <span className="text-[#A63A2B]">*</span>
            </label>
            <input
              id="ihk_phone"
              type="tel"
              placeholder="+91 97660 17917"
              value={formState.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={`${fieldClass("phone")} h-[54px]`}
            />
            <ValidationErrorBadge message={errors.phone} />
          </div>

          <div>
            <label htmlFor="ihk_email" className={labelClass("email")}>
              Email Address <span className="text-[#A63A2B]">*</span>
            </label>
            <input
              id="ihk_email"
              type="email"
              placeholder="you@example.com"
              value={formState.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={`${fieldClass("email")} h-[54px]`}
            />
            <ValidationErrorBadge message={errors.email} />
          </div>
        </div>

        {/* Row 5: Message / Order Requirements */}
        <div data-form-reveal>
          <label htmlFor="ihk_message" className={labelClass("message")}>
            Products, Weights & Message <span className="text-[#A63A2B]">*</span>
          </label>
          <textarea
            id="ihk_message"
            rows={6}
            maxLength={4000}
            placeholder="Share product names, pack sizes (250g / 500g / 1kg), or festive box quantities..."
            value={formState.message}
            onChange={(e) => updateField("message", e.target.value)}
            className={`${fieldClass("message")} resize-y`}
          />
          <ValidationErrorBadge message={errors.message} />
          <p className="font-instrument-sans m-0 mt-[8px] text-[13px] text-[#6B5D50]">
            {4000 - formState.message.length} characters remaining · Orders over ₹1,000 qualify for Free Shipping.
          </p>
        </div>

        {/* Row 6: Actions */}
        <div className="flex flex-wrap items-center gap-[14px] pt-[6px]">
          <button
            type="submit"
            data-testid="ihk-contact-submit"
            className="h-[52px] cursor-pointer border-0 bg-[#1C140D] px-[28px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#C88A2E] hover:text-[#1C140D]"
          >
            Send Inquiry
          </button>

          <a
            href={whatsappDirectPrefill}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] items-center justify-center border border-[#4A6B4D] bg-transparent px-[22px] font-nord text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A6B4D] no-underline transition-colors hover:bg-[#4A6B4D] hover:text-[#FAF7F2]"
          >
            Chat on WhatsApp ({IHK_BRAND.phoneDisplay})
          </a>
        </div>
      </form>

      {/* Submission Confirmation Response */}
      {submittedSummary && (
        <div
          ref={responseRef}
          role="status"
          data-testid="ihk-contact-success"
          className="mt-[28px] border border-[#4A6B4D] bg-[#EEF4EE] px-[20px] py-[22px] font-instrument-sans text-[15.5px] leading-[1.6] text-[#1C140D]"
        >
          <strong className="font-nord mb-[4px] block text-[11px] uppercase tracking-[0.16em] text-[#4A6B4D]">
            Inquiry Received
          </strong>
          {submittedSummary}
        </div>
      )}

      {/* Flagship Store Address, Phone & Direct Emails */}
      <section
        ref={addressRef}
        data-testid="ihk-contact-address"
        className="mt-[56px] grid grid-cols-1 min-[640px]:grid-cols-2 gap-[24px] border-t border-[#E4D9C8] pt-[40px]"
      >
        <div className="border border-[#E4D9C8] bg-[#F2ECE1] p-[24px]">
          <span className="font-nord block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C88A2E]">
            Chandrasekharpur Flagship Store
          </span>
          <h2 className="font-instrument-serif m-0 mt-[8px] text-[26px] font-normal text-[#1C140D]">
            {IHK_BRAND.fullName}
          </h2>
          <address className="font-instrument-sans mt-[12px] not-italic text-[15.5px] leading-[1.65] text-[#1C140D]">
            {IHK_BRAND.addressLines[0]}
            <br />
            {IHK_BRAND.addressLines[1]}
            <br />
            {IHK_BRAND.addressLines[2]}
          </address>
          <p className="font-instrument-sans m-0 mt-[12px] text-[13.5px] text-[#4A6B4D]">
            {IHK_BRAND.storeHours}
          </p>
        </div>

        <div className="border border-[#E4D9C8] bg-[#F2ECE1] p-[24px] flex flex-col justify-between">
          <div>
            <span className="font-nord block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A6B4D]">
              Direct Concierge & Wholesale Desk
            </span>
            <h2 className="font-instrument-serif m-0 mt-[8px] text-[26px] font-normal text-[#1C140D]">
              Phone & Email
            </h2>
            <div className="mt-[14px] space-y-[8px] font-instrument-sans text-[15.5px] text-[#1C140D]">
              <p className="m-0">
                <strong className="font-semibold">Phone / WhatsApp:</strong>{" "}
                <a
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C88A2E] no-underline hover:underline"
                >
                  {IHK_BRAND.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                <strong className="font-semibold">General:</strong>{" "}
                <a
                  href={`mailto:${IHK_BRAND.emails[0]}`}
                  className="text-[#1C140D] underline decoration-[#C88A2E] hover:text-[#C88A2E]"
                >
                  {IHK_BRAND.emails[0]}
                </a>
              </p>
              <p className="m-0">
                <strong className="font-semibold">Sales & Bulk:</strong>{" "}
                <a
                  href={`mailto:${IHK_BRAND.emails[1]}`}
                  className="text-[#1C140D] underline decoration-[#C88A2E] hover:text-[#C88A2E]"
                >
                  {IHK_BRAND.emails[1]}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-[20px]">
            <Link
              href="/gallery"
              className="font-nord inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C140D] no-underline hover:text-[#C88A2E]"
            >
              Browse Full Product Catalog →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
