"use client";

import type { ChangeEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Shared form controls for tool workspaces. */

type FieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
};

export function Field({ label, hint, children }: FieldProps) {
  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-white/75">
        {label}
      </span>
      {children}
      {hint ? (
        <p className="mt-1.5 text-[11px] leading-relaxed text-faint">{hint}</p>
      ) : null}
    </div>
  );
}

type QualitySliderProps = {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  min?: number;
  max?: number;
};

export function QualitySlider({
  value,
  onChange,
  disabled = false,
  min = 10,
  max = 100,
}: QualitySliderProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={`Quality: ${value}%`}
        className="w-full disabled:cursor-not-allowed disabled:opacity-50"
      />
      <span className="w-12 shrink-0 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-center text-xs font-semibold text-white tabular-nums">
        {value}%
      </span>
    </div>
  );
}

type SelectFieldProps = {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  ariaLabel?: string;
};

export function SelectField({
  value,
  onChange,
  options,
  disabled = false,
  ariaLabel,
}: SelectFieldProps) {
  return (
    <select
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-xl border border-white/10 bg-[#0b0718] px-3 py-2.5 text-sm text-white shadow-sm transition-colors focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

type NumberFieldProps = {
  value: string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  suffix?: string;
  ariaLabel?: string;
  disabled?: boolean;
};

export function NumberField({
  value,
  onChange,
  min = 1,
  max,
  suffix,
  ariaLabel,
  disabled = false,
}: NumberFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value.replace(/[^0-9]/g, "");
    onChange(next);
  };

  return (
    <div className="relative">
      <input
        type="text"
        inputMode="numeric"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={handleChange}
        className={cn(
          "w-full rounded-xl border border-white/10 bg-[#0b0718] py-2.5 text-sm text-white shadow-sm transition-colors placeholder:text-white/30 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          suffix ? "pr-12 pl-3" : "px-3"
        )}
      />
      {suffix ? (
        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[11px] font-medium text-white/35">
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

type ColorFieldProps = {
  value: string;
  onChange: (value: string) => void;
  presets?: string[];
  disabled?: boolean;
};

export function ColorField({
  value,
  onChange,
  presets = ["#ffffff", "#000000", "#f3f4f6"],
  disabled = false,
}: ColorFieldProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        disabled={disabled}
        aria-label="Background colour"
        onChange={(event) => onChange(event.target.value)}
        className="size-9 shrink-0 cursor-pointer rounded-lg border border-white/15 bg-white/[0.04] p-1 disabled:cursor-not-allowed"
      />
      {presets.map((preset) => (
        <button
          key={preset}
          type="button"
          disabled={disabled}
          aria-label={`Use colour ${preset}`}
          aria-pressed={value.toLowerCase() === preset.toLowerCase()}
          onClick={() => onChange(preset)}
          className={cn(
            "size-9 shrink-0 rounded-lg border shadow-sm transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50",
            value.toLowerCase() === preset.toLowerCase()
              ? "border-white/70 ring-2 ring-violet-400/50"
              : "border-white/20"
          )}
          style={{ backgroundColor: preset }}
        />
      ))}
    </div>
  );
}

type ActionButtonProps = {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export function ActionButton({
  children,
  onClick,
  disabled = false,
  variant = "primary",
}: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={
        variant === "primary"
          ? {
              backgroundImage:
                "linear-gradient(135deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
            }
          : undefined
      }
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto",
        variant === "primary"
          ? "text-white shadow-[0_14px_34px_-14px_rgba(124,92,255,0.9)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-16px_rgba(124,92,255,1)]"
          : "border border-white/10 bg-white/[0.04] text-white/70 shadow-sm hover:border-white/25 hover:text-white"
      )}
    >
      {children}
    </button>
  );
}

type ToggleGroupProps = {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  disabled?: boolean;
};

/** Segmented-button group for small option sets (e.g. aspect ratios). */
export function ToggleGroup({
  options,
  value,
  onChange,
  ariaLabel,
  disabled = false,
}: ToggleGroupProps) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            style={
              selected
                ? {
                    backgroundImage:
                      "linear-gradient(135deg, var(--tool-from, #7C5CFF), var(--tool-to, #A855F7))",
                  }
                : undefined
            }
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50",
              selected
                ? "border-transparent text-white shadow-[0_10px_24px_-12px_rgba(124,92,255,0.9)]"
                : "border-white/10 bg-white/[0.04] text-white/60 hover:border-white/25 hover:text-white"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
