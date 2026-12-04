import type { InputHTMLAttributes, ReactNode } from "react";

export interface Option {
  value: string;
  label: ReactNode;
  searchText?: string; // Optional override for filtering JSX options
  style?: React.CSSProperties; // Optional inline styles for the option
}

type SelectInputAttributes = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "type" | "role" | "children" | "disabled"
>

export interface SelectProps extends SelectInputAttributes {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}