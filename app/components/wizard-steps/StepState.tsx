"use client";

import { inputStyles } from "./index";

interface StepStateProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepState({ value, onChange }: StepStateProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
        What state do you live in?
      </h2>
      <input
        type="text"
        placeholder="e.g., California"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputStyles}
        autoFocus
      />
    </div>
  );
}
