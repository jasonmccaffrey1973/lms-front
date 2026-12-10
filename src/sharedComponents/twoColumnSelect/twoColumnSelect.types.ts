export type TwoColumnSelectOption = {
  value: string
  label: string
}

export type TwoColumnSelectProps = {
  availableOptions: TwoColumnSelectOption[]
  assignedOptions: TwoColumnSelectOption[]
  onAdd?: (values: string[]) => void | Promise<void>
  onRemove?: (values: string[]) => void | Promise<void>
  availableLabel?: string
  assignedLabel?: string
  availableEmptyMessage?: string
  assignedEmptyMessage?: string
  isDisabled?: boolean
  addDisabled?: boolean
  removeDisabled?: boolean
  className?: string
}

export type TwoColumnSelectBehaviorProps = Pick<
  TwoColumnSelectProps,
  "onAdd" | "onRemove" | "isDisabled" | "addDisabled" | "removeDisabled"
>
