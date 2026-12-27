"use client";

import { Check } from "lucide-react";
import { FeedbackChoiceOption } from "../types";
import { getFeedbackOptionClassName } from "../utils";

interface FeedbackChoiceFieldProps {
  /** Tên nhóm radio, mỗi câu hỏi một tên riêng */
  name: string;
  question: string;
  options: FeedbackChoiceOption[];
  value?: boolean;
  onChange: (answer: boolean) => void;
}

/** Một câu hỏi có/không: hai thẻ chọn, thẻ đang chọn có dấu tích. Không bắt buộc */
export function FeedbackChoiceField({
  name,
  question,
  options,
  value,
  onChange,
}: FeedbackChoiceFieldProps) {
  return (
    <fieldset>
      <legend className="text-pretty text-sm/6 font-medium text-foreground">
        {question}
      </legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {options.map((option) => (
          <label
            key={option.label}
            className={getFeedbackOptionClassName(value === option.value)}
          >
            <input
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {value === option.value && (
              <Check aria-hidden className="size-4 shrink-0" />
            )}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
