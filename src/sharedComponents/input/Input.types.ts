import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react"

type NativeInputAttributes = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type" | "children">

type InputProps = NativeInputAttributes & {
    value?: string;
    onChange?: (value: string) => void;
    type?: HTMLInputTypeAttribute;
    label?: string;
    className?: string;
}

export type { InputProps };