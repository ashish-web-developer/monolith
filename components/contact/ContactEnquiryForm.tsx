"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  preferredContact: string;
  description: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "New Residential Architecture & Build",
  location: "",
  budget: "$1.5M – $3M",
  preferredContact: "Email",
  description: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactEnquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) next.location = "Please share the project city or region.";
    if (form.description.trim().length < 20) {
      next.description = "Please provide at least a brief 20-character summary of your project.";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedData({ ...form });
  };

  if (submittedData) {
    return (
      <div className="bg-limestone border border-charcoal/25 p-8 md:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-technical text-[11px] tracking-[0.16em] uppercase text-terracotta">
              Demonstration Submission Preview
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Enquiry formatted for {submittedData.name}.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Note: MONOLITH is a fictional demonstration studio, so this form validates and previews your enquiry locally without transmitting data to an external server.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-strong py-5 text-sm">
          <div>
            <dt className="font-technical text-[10px] uppercase tracking-[0.14em] text-stone">
              Project Type
            </dt>
            <dd className="text-charcoal mt-0.5">{submittedData.projectType}</dd>
          </div>
          <div>
            <dt className="font-technical text-[10px] uppercase tracking-[0.14em] text-stone">
              Location &amp; Budget
            </dt>
            <dd className="text-charcoal mt-0.5">
              {submittedData.location} · {submittedData.budget}
            </dd>
          </div>
          <div>
            <dt className="font-technical text-[10px] uppercase tracking-[0.14em] text-stone">
              Preferred Contact
            </dt>
            <dd className="text-charcoal mt-0.5">
              {submittedData.preferredContact} ({submittedData.email})
            </dd>
          </div>
          <div>
            <dt className="font-technical text-[10px] uppercase tracking-[0.14em] text-stone">
              Phone
            </dt>
            <dd className="text-charcoal mt-0.5">{submittedData.phone || "Not provided"}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setForm(INITIAL_STATE);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Demonstration Form</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="Alex Morgan"
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          />
          {errors.name && <p className="text-xs text-terracotta">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Email *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="alex@example.com"
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          />
          {errors.email && <p className="text-xs text-terracotta">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-phone"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Phone
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 (000) 555-0199"
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-location"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Site Location *
          </label>
          <input
            id="enquiry-location"
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            aria-invalid={Boolean(errors.location)}
            placeholder="City / Region"
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          />
          {errors.location && <p className="text-xs text-terracotta">{errors.location}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-type"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Project Type
          </label>
          <select
            id="enquiry-type"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          >
            <option>New Residential Architecture &amp; Build</option>
            <option>Commercial / Cultural Building</option>
            <option>Interior Architecture &amp; Millwork</option>
            <option>Adaptive Reuse / Renovation</option>
            <option>Structural Engineering &amp; Feasibility</option>
            <option>Project Management / Owner Advisory</option>
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-budget"
            className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
          >
            Approximate Construction Budget
          </label>
          <select
            id="enquiry-budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
          >
            <option>$500K – $1.5M</option>
            <option>$1.5M – $3M</option>
            <option>$3M – $6M</option>
            <option>$6M+</option>
            <option>Feasibility Study Only</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <span className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
          Preferred Contact Method
        </span>
        <div className="flex flex-wrap gap-3">
          {["Email", "Phone Consultation", "In-Studio Review"].map((method) => {
            const active = form.preferredContact === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, preferredContact: method })}
                aria-pressed={active}
                className={`px-4 py-2 font-technical text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                  active
                    ? "bg-obsidian text-ivory border-obsidian"
                    : "bg-ivory text-charcoal border-strong hover:border-charcoal"
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-description"
          className="block font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal"
        >
          Project Description &amp; Ambitions *
        </label>
        <textarea
          id="enquiry-description"
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          aria-invalid={Boolean(errors.description)}
          placeholder="Describe your site conditions, target floor area, timeline horizon, and spatial goals..."
          className="w-full px-4 py-3 bg-ivory border border-strong focus:border-terracotta focus:outline-none text-sm text-charcoal"
        />
        {errors.description && (
          <p className="text-xs text-terracotta">{errors.description}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted max-w-md">
          Demonstration form: validates inputs and displays a local confirmation summary without sending data to a live backend.
        </p>
        <button
          type="submit"
          className="px-8 py-4 bg-terracotta hover:bg-terracotta-dark text-ivory font-technical text-[11px] tracking-[0.18em] uppercase transition-colors shrink-0"
        >
          Submit Project Enquiry
        </button>
      </div>
    </form>
  );
}
