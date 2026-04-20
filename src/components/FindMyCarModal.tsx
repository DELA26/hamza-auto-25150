"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight, ArrowLeft, Car } from "lucide-react";
import Link from "next/link";
import { sampleCars, formatPrice } from "@/lib/data";
import { useAppStore } from "@/lib/store";

const questions = [
  {
    id: "budget",
    question: "What's your budget range?",
    options: ["Under $25,000", "$25,000 - $40,000", "$40,000 - $70,000", "Over $70,000"],
  },
  {
    id: "type",
    question: "What type of vehicle do you prefer?",
    options: ["Sedan", "SUV", "Crossover", "Any"],
  },
  {
    id: "priority",
    question: "What matters most to you?",
    options: ["Fuel Efficiency", "Performance", "Luxury & Comfort", "Value for Money"],
  },
  {
    id: "condition",
    question: "New or used?",
    options: ["Brand New Only", "Used is Fine", "No Preference"],
  },
];

export default function FindMyCarModal() {
  const { findMyCarOpen, setFindMyCarOpen, currency } = useAppStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers, [questions[step].id]: value };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const getRecommendations = () => {
    let filtered = [...sampleCars];
    const budget = answers.budget;
    if (budget === "Under $25,000") filtered = filtered.filter((c) => c.price < 25000);
    else if (budget === "$25,000 - $40,000") filtered = filtered.filter((c) => c.price >= 25000 && c.price <= 40000);
    else if (budget === "$40,000 - $70,000") filtered = filtered.filter((c) => c.price >= 40000 && c.price <= 70000);
    else if (budget === "Over $70,000") filtered = filtered.filter((c) => c.price > 70000);

    if (answers.condition === "Brand New Only") filtered = filtered.filter((c) => c.condition === "New");
    else if (answers.condition === "Used is Fine") filtered = filtered.filter((c) => c.condition === "Used");

    return filtered.slice(0, 3);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const close = () => {
    setFindMyCarOpen(false);
    setTimeout(reset, 300);
  };

  return (
    <AnimatePresence>
      {findMyCarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-surface border border-border rounded-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-background" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Find My Car</h3>
                  <p className="text-xs text-muted">Smart car recommendation</p>
                </div>
              </div>
              <button onClick={close} className="p-2 text-muted hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {!showResults ? (
                <>
                  <div className="flex gap-1.5 mb-6">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i <= step ? "bg-gold" : "bg-border"
                        }`}
                      />
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h4 className="text-lg font-semibold text-foreground mb-4">
                        {questions[step].question}
                      </h4>
                      <div className="space-y-2">
                        {questions[step].options.map((option) => (
                          <button
                            key={option}
                            onClick={() => handleSelect(option)}
                            className="w-full text-left px-4 py-3 rounded-xl border border-border text-foreground hover:border-gold hover:bg-surface-light transition-all"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="flex items-center gap-1 mt-4 text-sm text-muted hover:text-gold transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  )}
                </>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h4 className="text-lg font-semibold text-foreground mb-1">
                    Your Recommended Cars
                  </h4>
                  <p className="text-sm text-muted mb-4">Based on your preferences</p>
                  <div className="space-y-3">
                    {getRecommendations().map((car) => (
                      <Link
                        key={car.id}
                        href={`/inventory/${car.id}`}
                        onClick={close}
                        className="flex items-center gap-4 p-3 rounded-xl border border-border hover:border-gold transition-colors group"
                      >
                        <div className="w-12 h-12 gold-gradient rounded-lg flex items-center justify-center shrink-0">
                          <Car className="w-6 h-6 text-background" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground group-hover:text-gold transition-colors truncate">
                            {car.name}
                          </p>
                          <p className="text-sm text-muted">{car.year} · {car.country}</p>
                        </div>
                        <p className="font-bold gold-text text-sm">
                          {formatPrice(car.price, currency)}
                        </p>
                      </Link>
                    ))}
                    {getRecommendations().length === 0 && (
                      <p className="text-center text-muted py-8">
                        No exact matches found. Try a{" "}
                        <Link href="/custom-order" onClick={close} className="text-gold underline">
                          custom order
                        </Link>{" "}
                        instead!
                      </p>
                    )}
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={reset}
                      className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm text-foreground hover:border-gold transition-colors"
                    >
                      Start Over
                    </button>
                    <Link
                      href="/inventory"
                      onClick={close}
                      className="flex-1 px-4 py-2.5 gold-gradient text-background font-semibold text-sm text-center rounded-lg flex items-center justify-center gap-1"
                    >
                      Browse All <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
