"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import {
  StepAge,
  StepCircumcisionAge,
  StepConsent,
  StepImpact,
  StepState,
  StepName,
  StepEmail,
} from "./wizard-steps";

interface IntakeWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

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

export function IntakeWizard({ isOpen, onClose }: IntakeWizardProps) {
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
      // Submit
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

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setIsSubmitted(false);
      setFormData({
        age: "",
        circumcisionAge: "",
        consent: "",
        impact: "",
        state: "",
        fullName: "",
        email: "",
      });
    }, 300);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative flex h-[90vh] w-full max-w-lg flex-col rounded-t-3xl bg-primary sm:h-auto sm:min-h-[500px] sm:rounded-3xl"
            onKeyDown={handleKeyDown}
          >
            {!isSubmitted ? (
              <>
                {/* Header */}
                <div className="flex items-center justify-between p-6">
                  <div className="flex gap-2">
                    {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                      <motion.div
                        key={i}
                        className={`h-2 w-8 rounded-full ${
                          i + 1 <= step ? "bg-accent" : "bg-white/20"
                        }`}
                        initial={false}
                        animate={{
                          scale: i + 1 === step ? 1.1 : 1,
                        }}
                      />
                    ))}
                  </div>
                  <button
                    onClick={handleClose}
                    className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Step content */}
                <div className="relative flex-1 overflow-hidden px-6">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={step}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-6 top-0"
                    >
                      {renderStep()}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between p-6">
                  <button
                    onClick={goBack}
                    disabled={step === 1}
                    className="flex items-center gap-2 rounded-full px-4 py-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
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
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-6">
                <p className="text-white">Submitted! Case ID: {caseId}</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
