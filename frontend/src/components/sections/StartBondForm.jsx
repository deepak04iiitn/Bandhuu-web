"use client";

import { useState } from "react";

const cities = [
  "New Delhi", "Mumbai", "Bangalore", "Chennai",
  "Kolkata", "Hyderabad", "Pune", "Lucknow",
  "Ahmedabad", "Jaipur", "Surat", "Kochi",
  "Chandigarh", "Bhopal", "Indore", "Other",
];

const interestOptions = [
  "Food & Cuisine", "Art & Culture", "Literature",
  "Cinema & Theatre", "Music", "Sports & Fitness",
  "Technology", "Spirituality", "Fashion", "Entrepreneurship",
];

export default function StartBondForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", email: "", from: "", to: "", interests: [],
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function toggleInterest(interest) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter((i) => i !== interest)
        : [...f.interests, interest],
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="p-10 bg-surface-container-low rounded-lg border border-outline-variant text-center">
        <span className="material-symbols-outlined text-[48px] text-primary mb-4 block">favorite</span>
        <h3 className="font-headline-sm text-headline-sm text-on-background mb-3">Your bond is set.</h3>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mx-auto">
          Welcome to the network, {form.name.split(" ")[0]}. We&apos;ll reach out when access opens in your city.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-4 mb-10">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-4">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-label-caps text-label-caps transition-all duration-300 ${
                n === step
                  ? "bg-primary text-on-primary"
                  : n < step
                  ? "bg-surface-container-high text-on-surface line-through"
                  : "border border-outline-variant text-on-surface-variant"
              }`}
            >
              {n < step ? "✓" : n}
            </div>
            {n < 3 && <div className={`h-[1px] w-8 ${n < step ? "bg-primary" : "bg-outline-variant"}`} />}
          </div>
        ))}
        <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest ml-2">
          {step === 1 ? "IDENTITY" : step === 2 ? "YOUR BOND" : "INTERESTS"}
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Identity */}
        {step === 1 && (
          <div className="flex flex-col gap-8">
            <FloatingField id="name" name="name" type="text" label="FULL NAME" value={form.name} onChange={handleChange} required />
            <FloatingField id="email" name="email" type="email" label="EMAIL ADDRESS" value={form.email} onChange={handleChange} required />
            <button
              type="button"
              disabled={!form.name || !form.email}
              onClick={() => setStep(2)}
              className="mt-2 self-start py-4 px-10 bg-primary text-on-primary font-label-caps text-label-caps hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 rounded tracking-widest"
            >
              NEXT
            </button>
          </div>
        )}

        {/* Step 2: Bond definition */}
        {step === 2 && (
          <div className="flex flex-col gap-8">
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant tracking-widest block mb-3">WHERE ARE YOU FROM?</label>
              <select name="from" value={form.from} onChange={handleChange} required className="block w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded focus:outline-none focus:border-primary font-body-md text-body-md text-on-surface">
                <option value="">Select your hometown</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant tracking-widest block mb-3">WHERE ARE YOU NOW?</label>
              <select name="to" value={form.to} onChange={handleChange} required className="block w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded focus:outline-none focus:border-primary font-body-md text-body-md text-on-surface">
                <option value="">Select your current city</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(1)} className="py-4 px-8 border border-outline-variant font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container transition-colors duration-200 rounded tracking-widest">
                BACK
              </button>
              <button type="button" disabled={!form.from || !form.to} onClick={() => setStep(3)} className="py-4 px-10 bg-primary text-on-primary font-label-caps text-label-caps hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 rounded tracking-widest">
                NEXT
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Interests */}
        {step === 3 && (
          <div className="flex flex-col gap-8">
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant tracking-widest block mb-4">WHAT CONNECTS YOU? (choose any)</label>
              <div className="flex flex-wrap gap-3">
                {interestOptions.map((interest) => {
                  const active = form.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-4 py-2 rounded font-label-caps text-label-caps tracking-widest transition-all duration-200 ${
                        active
                          ? "bg-primary text-on-primary border border-primary"
                          : "border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(2)} className="py-4 px-8 border border-outline-variant font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container transition-colors duration-200 rounded tracking-widest">
                BACK
              </button>
              <button type="submit" className="py-4 px-10 bg-primary text-on-primary font-label-caps text-label-caps hover:bg-primary-container transition-all duration-300 rounded tracking-widest">
                START MY BOND
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

function FloatingField({ id, name, type, label, value, onChange, required }) {
  return (
    <div className="relative">
      <input id={id} name={name} type={type} required={required} placeholder=" " value={value} onChange={onChange}
        className="block w-full px-0 py-3 bg-transparent border-0 border-b border-outline-variant appearance-none focus:outline-none focus:ring-0 focus:border-primary peer placeholder-transparent font-body-md text-body-md text-on-surface transition-colors duration-300"
      />
      <label htmlFor={id} className="absolute font-label-caps text-label-caps text-on-surface-variant duration-300 transform -translate-y-6 scale-[0.85] top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-[0.85] peer-focus:-translate-y-6 tracking-widest">
        {label}
      </label>
    </div>
  );
}
