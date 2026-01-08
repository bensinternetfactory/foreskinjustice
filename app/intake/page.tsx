"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  StepAge,
  StepCircumcisionAge,
  StepConsent,
  StepImpact,
  StepState,
  StepName,
  StepEmail,
} from "../components/wizard-steps";

interface FormData {
  age: string;
  circumcisionAge: string;
  consent: string;
  impact: string;
  state: string;
  fullName: string;
  email: string;
}

const TOTAL_STEPS = 7;

export default function IntakePage() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [caseId, setCaseId] = useState("");
  const [formData, setFormData] = useState<FormData>({
    age: "",
    circumcisionAge: "",
    consent: "",
    impact: "",
    state: "",
    fullName: "",
    email: "",
  });

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const goNext = useCallback(() => {
    if (step < TOTAL_STEPS) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      const id = `FC-2024-${Math.floor(1000 + Math.random() * 9000)}`;
      setCaseId(id);
      setIsSubmitted(true);
    }
  }, [step]);

  const goBack = useCallback(() => {
    if (step > 1) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  }, [step]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && step < TOTAL_STEPS) {
        goNext();
      }
    },
    [step, goNext]
  );

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepAge
            value={formData.age}
            onChange={(v) => updateField("age", v)}
          />
        );
      case 2:
        return (
          <StepCircumcisionAge
            value={formData.circumcisionAge}
            onChange={(v) => updateField("circumcisionAge", v)}
            onAutoAdvance={goNext}
          />
        );
      case 3:
        return (
          <StepConsent
            value={formData.consent}
            onChange={(v) => updateField("consent", v)}
            onAutoAdvance={goNext}
          />
        );
      case 4:
        return (
          <StepImpact
            value={formData.impact}
            onChange={(v) => updateField("impact", v)}
          />
        );
      case 5:
        return (
          <StepState
            value={formData.state}
            onChange={(v) => updateField("state", v)}
          />
        );
      case 6:
        return (
          <StepName
            value={formData.fullName}
            onChange={(v) => updateField("fullName", v)}
          />
        );
      case 7:
        return (
          <StepEmail
            value={formData.email}
            onChange={(v) => updateField("email", v)}
          />
        );
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <img
          src="/black.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <main
      className="flex min-h-screen flex-col bg-white pt-16"
      onKeyDown={handleKeyDown}
    >
      {/* Progress bar */}
      <div className="border-b border-slate-200 px-6 py-4">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-6 rounded-full transition-colors ${
                  i + 1 <= step ? "bg-accent" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-6 py-12">
          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                className="will-change-transform"
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={goBack}
              disabled={step === 1}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ArrowLeft className="h-5 w-5" />
              Back
            </button>
            <button
              onClick={goNext}
              className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {step === TOTAL_STEPS ? "Submit" : "Continue"}
              {step < TOTAL_STEPS && <ArrowRight className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
