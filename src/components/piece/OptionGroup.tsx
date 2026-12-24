"use client";

import { useId } from "react";

export type Option = { value: string; label: string };
export type OptionSet = { label?: string; options: Option[] };

type Props = {
  legend: string;
  /** One or more labelled rows of options; all rows share one choice. */
  groups: OptionSet[];
  value: string | null;
  onChange: (value: string) => void;
};

/** Plain strings as one unlabelled row of options. */
export const asGroup = (options: readonly string[]): OptionSet[] => [{ options: options.map((o) => ({ value: o, label: o })) }];

/**
 * Native radio buttons inside a fieldset: arrow keys, Tab and screen readers
 * work as expected. The inputs are visually hidden and the labels are the boxes.
 * Rows can carry a small label (e.g. "Women's ready sizes"); the radios still
 * form one group, so only one option across all rows can be chosen.
 */
export function OptionGroup({ legend, groups, value, onChange }: Props) {
  const name = useId();

  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">
        {legend}
        {value ? <span className="font-normal text-muted-cream">: {value}</span> : null}
      </legend>
      <div className="flex flex-col gap-4">
        {groups.map((group, gi) => (
          <div key={group.label ?? gi}>
            {group.label ? (
              <p aria-hidden="true" className="mb-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-cream">
                {group.label}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              {group.options.map((option) => (
                <label
                  key={option.value}
                  className="relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-ink/30 px-4 text-sm transition-[color,background-color,border-color,transform] duration-300 ease-brand hover:border-ink active:scale-[0.96] motion-reduce:active:scale-100 has-checked:border-ink has-checked:bg-ink has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[color:var(--focus-ring)] has-focus-visible:outline-solid"
                >
                  <input
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={value === option.value}
                    onChange={() => onChange(option.value)}
                    className="sr-only"
                  />
                  {/* Screen readers hear the full value ("Women's 12"); sighted users see "12" under its row label. */}
                  <span aria-hidden={option.label !== option.value ? true : undefined}>{option.label}</span>
                  {option.label !== option.value ? <span className="sr-only">{option.value}</span> : null}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
