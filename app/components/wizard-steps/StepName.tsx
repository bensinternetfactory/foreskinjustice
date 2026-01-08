"use client";

import { inputStyles } from "./index";

interface StepNameProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepName({ value, onChange }: StepNameProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
        What&apos;s your full name?
      </h2>
      <input
        type="text"
        placeholder="Enter your full name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputStyles}
        autoFocus
      />
    </div>
  );
}
