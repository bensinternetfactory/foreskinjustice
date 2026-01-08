"use client";

import { inputStyles } from "./index";

interface StepEmailProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepEmail({ value, onChange }: StepEmailProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
        What&apos;s your email address?
      </h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputStyles}
        autoFocus
        inputMode="email"
      />
    </div>
  );
}
