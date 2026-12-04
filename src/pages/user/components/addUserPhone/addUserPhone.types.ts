import type { UserPhoneNumber } from "../../user.types"

type AddUserPhoneItem = {
  id?: string
  type?: string | null
  customType?: string | null
  number?: string | null
  isDefault?: boolean
  default?: boolean
  isPrimary?: boolean
  primary?: boolean
  archived?: boolean
}

type UseAddUserPhoneProps = {
  phoneList?: AddUserPhoneItem[]
  onAddPhone?: () => void
}

type AddUserPhoneProps = {
  phoneList?: UserPhoneNumber[]
  onAddPhone?: () => void
  onUpdatePhone?: (index: number, patch: Partial<UserPhoneNumber>) => void
  onArchivePhone?: (index: number) => void
  onSetPrimaryPhone?: (index: number) => void
  isViewMode?: boolean
}

export type { AddUserPhoneItem, UseAddUserPhoneProps, AddUserPhoneProps }