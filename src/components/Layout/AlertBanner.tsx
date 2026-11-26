"use client";

import React, { useState, useEffect } from "react";
import { FaExclamationTriangle, FaTimes } from "react-icons/fa";

// Plain markup rather than NextUI's <Alert>: Alert is one of the components
// that pulls framer-motion into the bundle every page has to download and
// hydrate. A static banner does not need an animation library.
export default function AlertBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem("alert-banner-dismissed");
    if (!isDismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("alert-banner-dismissed", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="w-full bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100">
      <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-2.5 text-sm">
        <FaExclamationTriangle className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <p className="flex-1">
          <span className="font-semibold">Independent Resource</span>
          <span className="opacity-90"> — This is an independent help hub. Not affiliated with SASSA or the South African government.</span>
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss notice"
          className="shrink-0 rounded p-1 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/40"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
