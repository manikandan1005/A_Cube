"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_SECTION_CONTENT } from "@/constants/contact";
import { PRODUCTS_DATA } from "@/constants/home";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { createInquiryWhatsAppUrl } from "../services/contactService";

export function ContactInquiryForm() {
  const [name, setName] = useState("");
  const [productName, setProductName] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const whatsappUrl = createInquiryWhatsAppUrl({
      name,
      productName,
      date,
      message,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setName("");
    setProductName("");
    setDate("");
    setMessage("");
  };

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container size="md">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
          <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
            {CONTACT_SECTION_CONTENT.formTitle}
          </h2>

          {submitted ? (
            <p className="mb-6 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              {CONTACT_SECTION_CONTENT.formSuccessMessage}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-slate-700">
                  {CONTACT_SECTION_CONTENT.formNameLabel}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={CONTACT_SECTION_CONTENT.formNamePlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#f1062d]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-slate-700">
                  {CONTACT_SECTION_CONTENT.formProductLabel}
                </span>
                <select
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#f1062d]"
                >
                  <option value="" disabled>
                    {CONTACT_SECTION_CONTENT.formProductPlaceholder}
                  </option>
                  {PRODUCTS_DATA.map((product) => (
                    <option key={product.id} value={product.name}>
                      {product.name}
                    </option>
                  ))}
                  <option value={CONTACT_SECTION_CONTENT.formCustomProductOption}>
                    {CONTACT_SECTION_CONTENT.formCustomProductOption}
                  </option>
                </select>
              </label>

              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-sm font-semibold text-slate-700">
                  {CONTACT_SECTION_CONTENT.formDateLabel}
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#f1062d]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-slate-700">
                {CONTACT_SECTION_CONTENT.formMessageLabel}
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={CONTACT_SECTION_CONTENT.formMessagePlaceholder}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#f1062d]"
              />
            </label>

            <Button type="submit" variant="primary" size="md">
              {CONTACT_SECTION_CONTENT.formSubmitLabel}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}
