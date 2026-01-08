"use client";

import { selectOptionStyles, selectedOptionStyles } from "./index";

interface StepConsentProps {
  value: string;
  onChange: (value: string) => void;
  onAutoAdvance: () => void;
}

const options = [
  "No, I was too young to consent",
  "No, I explicitly said no",
  "I was not informed of the risks",
  "Other circumstances",
];

export function StepConsent({ value, onChange, onAutoAdvance }: StepConsentProps) {
  const handleSelect = (option: string) => {
    onChange(option);
    setTimeout(onAutoAdvance, 300);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
        Did you consent to the procedure?
      </h2>
      <div className="space-y-3">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className={value === option ? selectedOptionStyles : selectOptionStyles}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
