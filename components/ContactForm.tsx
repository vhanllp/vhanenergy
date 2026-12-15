"use client";

import { useState, type FormEvent } from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [scope, setScope] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    const lines = [
      "Hi ETS, I would like to submit an inquiry:",
      fullName ? `Name: ${fullName}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      company.trim() ? `Company: ${company.trim()}` : null,
      budget ? `Estimated Budget: ${budget}` : null,
      timeline ? `Project Timeline: ${timeline}` : null,
      scope.trim() ? `Project Scope: ${scope.trim()}` : null,
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
            First Name
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium"
            placeholder="Jane"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
            Last Name
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium"
          placeholder="jane.doe@company.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
          Company / Organization
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium"
          placeholder="ACME Industries"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
            Estimated Budget
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium appearance-none cursor-pointer"
          >
            <option value="" disabled>
              Select Budget Range
            </option>
            <option value="Under $1M">Under $1M</option>
            <option value="$1M - $5M">$1M - $5M</option>
            <option value="$5M - $15M">$5M - $15M</option>
            <option value="$15M+">$15M+</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
            Project Timeline
          </label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium appearance-none cursor-pointer"
          >
            <option value="" disabled>
              Select Timeline
            </option>
            <option value="Immediate / RFP Active">Immediate / RFP Active</option>
            <option value="Next 3-6 Months">Next 3-6 Months</option>
            <option value="Planning for 2027+">Planning for 2027+</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold tracking-widest text-ets-steel uppercase">
          Project Scope / Technical Requirements
        </label>
        <textarea
          value={scope}
          onChange={(e) => setScope(e.target.value)}
          className="w-full border-b-2 border-[#DCE3E8] py-3 px-0 focus:outline-none focus:border-ets-accent bg-transparent text-ets-navy text-base transition-colors font-medium resize-none h-24"
          placeholder="Briefly describe your operational needs or attach RFP link..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-ets-navy text-white font-bold tracking-[0.14em] uppercase py-4 mt-4 hover:bg-ets-accent transition-colors text-sm cursor-pointer"
      >
        Submit Inquiry via WhatsApp →
      </button>

      <p className="text-xs text-ets-steel font-medium text-center mt-2">
        A member of our engineering team will respond within 24 hours.
      </p>
    </form>
  );
}
