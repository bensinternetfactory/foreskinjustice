"use client";

interface StepImpactProps {
  value: string;
  onChange: (value: string) => void;
}

export function StepImpact({ value, onChange }: StepImpactProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">
        How has this affected your life?
      </h2>
      <textarea
        placeholder="Share your experience (optional)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[150px] w-full rounded-2xl bg-white/10 p-5 text-lg text-white placeholder-white/40 outline-none ring-2 ring-transparent transition-all focus:bg-white/15 focus:ring-accent"
        autoFocus
      />
    </div>
  );
}
