"use client";

import { useState } from "react";

const subjects = ["General Inquiry", "Press & Media", "Partnership", "Report an Issue", "Other"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name && form.email && form.message) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="p-10 bg-surface-container-low rounded-lg border border-outline-variant text-center">
        <span className="material-symbols-outlined text-[48px] text-primary mb-4 block">check_circle</span>
        <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">Message sent.</h3>
        <p className="font-body-md text-body-md text-on-surface-variant">
          We&apos;ll get back to you within 2–3 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <FloatingField
          id="name" name="name" type="text" label="YOUR NAME"
          value={form.name} onChange={handleChange} required
        />
        <FloatingField
          id="email" name="email" type="email" label="EMAIL ADDRESS"
          value={form.email} onChange={handleChange} required
        />
      </div>

      {/* Subject */}
      <div className="relative">
        <select
          id="subject" name="subject"
          value={form.subject} onChange={handleChange}
          className="block w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant appearance-none focus:outline-none focus:ring-0 focus:border-primary font-body-md text-body-md text-on-surface transition-colors duration-300 cursor-pointer"
        >
          <option value="">Select a subject</option>
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <label className="absolute top-[-8px] font-label-caps text-label-caps text-on-surface-variant tracking-widest text-[10px]">
          SUBJECT
        </label>
      </div>

      {/* Message */}
      <div className="relative">
        <textarea
          id="message" name="message" rows={5} required
          placeholder=" " value={form.message} onChange={handleChange}
          className="block w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant resize-none appearance-none focus:outline-none focus:ring-0 focus:border-primary peer placeholder-transparent font-body-md text-body-md text-on-surface transition-colors duration-300"
        />
        <label
          htmlFor="message"
          className="absolute font-label-caps text-label-caps text-on-surface-variant duration-300 transform -translate-y-6 scale-[0.85] top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-[0.85] peer-focus:-translate-y-6 tracking-widest"
        >
          YOUR MESSAGE
        </label>
      </div>

      <button
        type="submit"
        className="mt-2 self-start py-4 px-10 bg-primary text-on-primary font-label-caps text-label-caps hover:bg-primary-container transition-colors duration-300 rounded tracking-widest"
      >
        SEND MESSAGE
      </button>
    </form>
  );
}

function FloatingField({ id, name, type, label, value, onChange, required }) {
  return (
    <div className="relative">
      <input
        id={id} name={name} type={type} required={required}
        placeholder=" " value={value} onChange={onChange}
        className="block w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant appearance-none focus:outline-none focus:ring-0 focus:border-primary peer placeholder-transparent font-body-md text-body-md text-on-surface transition-colors duration-300"
      />
      <label
        htmlFor={id}
        className="absolute font-label-caps text-label-caps text-on-surface-variant duration-300 transform -translate-y-6 scale-[0.85] top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-[0.85] peer-focus:-translate-y-6 tracking-widest"
      >
        {label}
      </label>
    </div>
  );
}
