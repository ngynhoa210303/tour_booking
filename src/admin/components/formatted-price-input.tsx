"use client";

import React from "react";

type Props = {
  value: string;
  onChange: (rawDigits: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
};

function formatDots(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return new Intl.NumberFormat("vi-VN").format(Number(digits));
}

export function FormattedPriceInput({
  value,
  onChange,
  placeholder = "VD: 10.000.000",
  className = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900",
  disabled = false,
}: Props) {
  return (
    <input
      type="text"
      inputMode="numeric"
      disabled={disabled}
      value={formatDots(value)}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "");
        onChange(digits);
      }}
      placeholder={placeholder}
      className={className}
    />
  );
}
