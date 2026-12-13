import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

type Item = { value: string; label: string; disabled: boolean };
type Props = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  children: ReactNode;
};

export function StyledSelect({
  children,
  className = "",
  value,
  defaultValue,
  onChange,
  disabled,
  ...props
}: Props) {
  const items: Item[] = Children.toArray(children)
    .filter(isValidElement)
    .filter((child) => child.type === "option")
    .map((child) => {
      const p = child.props as {
        value?: string | number;
        children?: ReactNode;
        disabled?: boolean;
      };
      return {
        value: String(p.value ?? p.children ?? ""),
        label: String(p.children ?? ""),
        disabled: !!p.disabled,
      };
    });
  const [internal, setInternal] = useState(
    String(defaultValue ?? items[0]?.value ?? ""),
  );
  const selected = String(value ?? internal);
  const [open, setOpen] = useState(false);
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

  function choose(item: Item) {
    if (item.disabled) return;
    setInternal(item.value);
    onChange?.({
      target: { value: item.value, name: props.name },
      currentTarget: { value: item.value, name: props.name },
    } as ChangeEvent<HTMLSelectElement>);
    setOpen(false);
    trigger.current?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const active = optionRefs.current.findIndex(
        (node) => node === document.activeElement,
      );
      const current =
        active < 0
          ? items.findIndex((item) => item.value === selected)
          : active;
      let next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : (current + (event.key === "ArrowDown" ? 1 : -1) + items.length) %
              items.length;
      while (items[next]?.disabled && next !== current)
        next = (next + 1) % items.length;
      optionRefs.current[next]?.focus();
    }
  }

  return (
    <div className={`styled-select ${className}`} ref={root}>
      <select
        {...props}
        className="styled-select-native"
        value={selected}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          setInternal(event.target.value);
          onChange?.(event);
        }}
      >
        {children}
      </select>
      <button
        ref={trigger}
        type="button"
        className="styled-select-trigger"
        aria-label={props["aria-label"]}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKeyDown}
      >
        <span className="styled-select-value">
          {items.find((item) => item.value === selected)?.label ?? selected}
        </span>
        <motion.span
          className="styled-select-chevron"
          animate={{ rotate: open && !reduced ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="listbox"
            aria-label={props["aria-label"] ?? props.name}
            className="styled-select-menu"
            initial={reduced ? false : { opacity: 0, y: -7, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -5, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.17 }}
          >
            {items.map((item, index) => (
              <button
                key={`${item.value}-${index}`}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                role="option"
                aria-selected={item.value === selected}
                disabled={item.disabled}
                className="styled-select-option"
                onClick={() => choose(item)}
                onKeyDown={onKeyDown}
              >
                <span>{item.label}</span>
                {item.value === selected && (
                  <Check size={15} aria-hidden="true" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
