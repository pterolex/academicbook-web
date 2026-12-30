"use client";
import { useField } from "formik";
import type { KeyboardEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { inputClass, inputStyle } from "@/components/FormField";
import type { DeliveryPoint } from "@/lib/ApiClient";

const TYPING_PAUSE_MS = 300;

export interface SuggestFieldProps {
  disabled?: boolean;
  label: string;
  // Shortest text worth searching for; 0 also searches when the field is focused.
  minLength: number;
  name: string;
  onPick: (option: DeliveryPoint) => void;
  // Reports whether a search worked. After the customer has left the field, only
  // a failure is reported.
  onSearched: (ok: boolean) => void;
  onType: (text: string) => void;
  // Whether the current text was picked from the options.
  picked: boolean;
  placeholder?: string;
  // Looks up options for the typed text. Null turns the field into a plain input.
  search: ((query: string) => Promise<DeliveryPoint[]>) | null;
}

// Required Formik text field that offers options from a remote search.
export function SuggestField({
  name,
  label,
  picked,
  placeholder,
  disabled = false,
  minLength,
  search,
  onType,
  onPick,
  onSearched,
}: SuggestFieldProps) {
  const [field, meta] = useField<string>(name);
  const id = useId();
  const error = meta.touched ? meta.error : undefined;
  // Null while there is nothing to show: not searched yet, picked, or closed.
  const [options, setOptions] = useState<DeliveryPoint[] | null>(null);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Numbers the searches so that a slow answer to an old one is dropped.
  const latest = useRef(0);
  // Set once the customer leaves the field or presses Escape.
  const dismissed = useRef(false);

  const cancel = () => {
    clearTimeout(timer.current);
    latest.current += 1;
  };

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      latest.current += 1;
    },
    []
  );

  // Hides the options but lets a running search finish: if it fails, the form
  // must still learn that typed text has to be accepted.
  const dismiss = () => {
    dismissed.current = true;
    setOptions(null);
  };

  const run = async (query: string) => {
    if (!search) {
      return;
    }
    const current = latest.current;
    let found: DeliveryPoint[] | null = null;
    try {
      found = await search(query);
    } catch {
      /* reported through onSearched */
    }
    if (current !== latest.current) {
      return;
    }
    setLoading(false);
    setActive(0);
    if (dismissed.current) {
      // A late success stays silent: the customer may already be typing into the
      // next field by hand, because an earlier search failed.
      if (!found) {
        onSearched(false);
      }
      return;
    }
    setOptions(found);
    onSearched(found !== null);
  };

  const schedule = (text: string, delay: number) => {
    cancel();
    dismissed.current = false;
    const query = text.trim();
    if (!search || query.length < minLength) {
      setLoading(false);
      setOptions(null);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(() => run(query), delay);
  };

  const pick = (option: DeliveryPoint) => {
    cancel();
    setLoading(false);
    setOptions(null);
    onPick(option);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (loading && e.key === "Enter") {
      // The options on screen, if any, are still those of the previous text.
      e.preventDefault();
      return;
    }
    if (!options?.length) {
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + options.length) % options.length;
      setActive(next);
      document
        .getElementById(`${id}-${next}`)
        ?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(options[active]);
    } else if (e.key === "Escape") {
      dismiss();
    }
  };

  return (
    <div className="relative text-sm">
      <label className="mb-1 block" htmlFor={id}>
        {label} <span style={{ color: "#c0392b" }}>*</span>
      </label>
      <input
        {...field}
        aria-activedescendant={options?.length ? `${id}-${active}` : undefined}
        aria-autocomplete="list"
        aria-controls={`${id}-list`}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-expanded={options !== null}
        aria-invalid={Boolean(error)}
        aria-required
        autoComplete="off"
        className={`${inputClass} disabled:opacity-60`}
        disabled={disabled}
        id={id}
        onBlur={(e) => {
          dismiss();
          field.onBlur(e);
        }}
        onChange={(e) => {
          onType(e.target.value);
          schedule(e.target.value, TYPING_PAUSE_MS);
        }}
        onFocus={(e) => {
          if (picked) {
            e.target.select();
          } else {
            schedule(field.value, 0);
          }
        }}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        role="combobox"
        style={inputStyle}
        type="text"
      />
      {options !== null && (
        <div
          className="absolute right-0 left-0 z-10 max-h-60 overflow-auto border shadow-md"
          id={`${id}-list`}
          role="listbox"
          style={inputStyle}
        >
          {options.map((o, i) => (
            // biome-ignore lint/a11y/useFocusableInteractive: focus stays in the input, which names the active option
            // biome-ignore lint/a11y/useKeyWithClickEvents: the input handles the keys
            <div
              aria-selected={i === active}
              className="cursor-pointer px-3 py-2"
              id={`${id}-${i}`}
              key={o.ref}
              onClick={() => pick(o)}
              // Keeps focus in the input, whose blur would close the list first.
              onMouseDown={(e) => e.preventDefault()}
              // Not onMouseEnter: it also fires when the list opens under a
              // resting pointer, and Enter would then pick that option.
              onMouseMove={() => setActive(i)}
              role="option"
              style={{
                background: i === active ? "var(--ab-bg-alt)" : undefined,
              }}
            >
              {o.name}
            </div>
          ))}
        </div>
      )}
      <div className="text-[color:var(--ab-muted)] text-xs" role="status">
        {loading && "Пошук…"}
        {options?.length === 0 && "Нічого не знайдено"}
      </div>
      {error && (
        <div className="text-red-600 text-xs" id={`${id}-error`}>
          {error}
        </div>
      )}
    </div>
  );
}
