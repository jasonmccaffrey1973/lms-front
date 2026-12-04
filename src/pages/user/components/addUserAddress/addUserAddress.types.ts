import type { UserPhysicalAddress } from "../../user.types"

type AddUserAddressItem = UserPhysicalAddress

type UseAddUserAddressProps = {
  addressList?: AddUserAddressItem[]
  onAddAddress?: () => void
}

type AddUserAddressProps = {
  addressList?: AddUserAddressItem[]
  onAddAddress?: () => void
  onUpdateAddress?: (index: number, patch: Partial<AddUserAddressItem>) => void
  onArchiveAddress?: (index: number) => void
  onSetPrimaryAddress?: (index: number) => void
  isViewMode?: boolean
}

export type { AddUserAddressItem, UseAddUserAddressProps, AddUserAddressProps }