import { useState } from "react"
import type { TwoColumnSelectBehaviorProps } from "./twoColumnSelect.types"

const useTwoColumnSelect = ({onAdd, onRemove, isDisabled, addDisabled, removeDisabled}: TwoColumnSelectBehaviorProps) => {

    const [selectedAvailable, setSelectedAvailable] = useState<Set<string>>(new Set())
    const [selectedAssigned, setSelectedAssigned] = useState<Set<string>>(new Set())

  const toggle = (setter: React.Dispatch<React.SetStateAction<Set<string>>>) => (value: string) => {
    setter((previous) => {
      const next = new Set(previous)
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return next
    })
  }

  const canAdd = !isDisabled && !addDisabled && selectedAvailable.size > 0 && Boolean(onAdd)
  const canRemove = !isDisabled && !removeDisabled && selectedAssigned.size > 0 && Boolean(onRemove)

  const handleAdd = async () => {
    if (!canAdd || !onAdd) return
    const values = [...selectedAvailable]
    try {
      await onAdd(values)
      setSelectedAvailable(new Set())
    } catch {
      // failure surfaced by the caller; keep the selection so the user can retry
    }
  }

  const handleRemove = async () => {
    if (!canRemove || !onRemove) return
    const values = [...selectedAssigned]
    try {
      await onRemove(values)
      setSelectedAssigned(new Set())
    } catch {
      // failure surfaced by the caller; keep the selection so the user can retry
    }
  }
  return {
    selectedAvailable,
    selectedAssigned,
    toggle,
    canAdd,
    canRemove,
    handleAdd,
    handleRemove,
    setSelectedAvailable,
    setSelectedAssigned,
  }

}

export default useTwoColumnSelect