import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export type MultiSelectOption = { value: string; label: string };
export type MultiSelectGroup = {
  label: string;
  options: MultiSelectOption[];
};

type Props = {
  groups: MultiSelectGroup[];
  value: string[];
  onChange: (next: string[]) => void;
  /** Nombre accesible del control y de la lista. */
  label: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export function MultiSelect({
  groups,
  value,
  onChange,
  label,
  placeholder = "Seleccionar opciones",
  disabled,
  className = "",
}: Props) {
  const options = groups.flatMap((group) => group.options);
  const selectedOptions = options.filter((option) =>
    value.includes(option.value),
  );
  const summary =
    selectedOptions.length === 0
      ? placeholder
      : selectedOptions.length === 1
        ? selectedOptions[0].label
        : selectedOptions.map((option) => option.label).join(" · ");
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"down" | "up">("down");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // Radix cierra el diálogo con Escape en fase de captura sobre document.
  // Mientras el menú está abierto, interceptamos Escape en window (antes que
  // document) para cerrar solo la lista.
  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      trigger.current?.focus();
    };
    window.addEventListener("keydown", onEscape, true);
    return () => window.removeEventListener("keydown", onEscape, true);
  }, [open]);

  // El menú abre hacia arriba si el diálogo no tiene espacio suficiente abajo.
  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    const triggerEl = trigger.current;
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    let scroller = triggerEl.parentElement;
    while (scroller) {
      const overflowY = getComputedStyle(scroller).overflowY;
      if (overflowY === "auto" || overflowY === "scroll") break;
      scroller = scroller.parentElement;
    }
    const bounds = scroller
      ? scroller.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight };
    const below = bounds.bottom - rect.bottom;
    const above = rect.top - bounds.top;
    setPlacement(below < 250 && above > below ? "up" : "down");
  }, [open]);

  // Al abrir, lleva el foco a la primera opción marcada (o a la primera).
  useEffect(() => {
    if (!open) return;
    const index = options.findIndex((option) =>
      value.includes(option.value),
    );
    optionRefs.current[Math.max(index, 0)]?.focus();
    // Solo al abrir: no queremos robar el foco en cada selección.
  }, [open]);

  function toggle(optionValue: string) {
    onChange(
      value.includes(optionValue)
        ? value.filter((item) => item !== optionValue)
        : [...value, optionValue],
    );
  }

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      if (!open) setOpen(true);
    }
  }

  function onOptionKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeMenu();
      return;
    }
    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Home" &&
      event.key !== "End"
    )
      return;
    event.preventDefault();
    const last = options.length - 1;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) %
            options.length;
    optionRefs.current[next]?.focus();
  }

  return (
    <div className={`multi-select ${className}`} ref={root}>
      <button
        ref={trigger}
        type="button"
        className="multi-select-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onTriggerKeyDown}
      >
        <span
          className={
            "multi-select-value" + (selectedOptions.length ? "" : " is-empty")
          }
        >
          {summary}
        </span>
        {selectedOptions.length > 0 && (
          <span className="multi-select-count" aria-hidden="true">
            {`${selectedOptions.length}/${options.length}`}
          </span>
        )}
        <motion.span
          className="multi-select-chevron"
          animate={{ rotate: open && !reduced ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className={
              "multi-select-menu" + (placement === "up" ? " is-up" : "")
            }
            initial={reduced ? false : { opacity: 0, y: -7, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -5, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.17 }}
          >
            <div className="multi-select-head">
              <span>
                {selectedOptions.length} de {options.length} seleccionadas
              </span>
              <div className="multi-select-head-actions">
                <button
                  type="button"
                  disabled={selectedOptions.length === options.length}
                  onClick={() => onChange(options.map((option) => option.value))}
                >
                  Todas
                </button>
                <button
                  type="button"
                  disabled={selectedOptions.length === 0}
                  onClick={() => onChange([])}
                >
                  Limpiar
                </button>
              </div>
            </div>
            <div
              id={id}
              role="listbox"
              aria-multiselectable="true"
              aria-label={label}
              className="multi-select-list"
            >
              {groups.map((group) => (
                <div
                  className="multi-select-group"
                  key={group.label}
                  role="group"
                  aria-label={group.label}
                >
                  <small>{group.label}</small>
                  {group.options.map((option) => {
                    const index = options.indexOf(option);
                    const isSelected = value.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        ref={(node) => {
                          optionRefs.current[index] = node;
                        }}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className="multi-select-option"
                        onClick={() => toggle(option.value)}
                        onKeyDown={(event) => onOptionKeyDown(event, index)}
                      >
                        <span className="multi-select-box" aria-hidden="true">
                          {isSelected && <Check size={12} />}
                        </span>
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
