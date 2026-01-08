"use client";

import { selectOptionStyles, selectedOptionStyles } from "./index";

interface StepCircumcisionAgeProps {
  value: string;
  onChange: (value: string) => void;
  onAutoAdvance: () => void;
}

const options = [
  "Infant (0-1 years)",
  "Child (2-12 years)",
  "Teenager (13-17 years)",
  "Adult (18+)",
  "I don&apos;t know",
];

export function StepCircumcisionAge({ value, onChange, onAutoAdvance }: StepCircumcisionAgeProps) {
  const handleSelect = (option: string) => {
    onChange(option);
    setTimeout(onAutoAdvance, 300);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">
        How old were you when you were circumcised?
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
