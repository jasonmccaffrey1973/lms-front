import { useState } from "react"
import type { FormEvent } from "react"
import type { UserFormValues, UseUserFormProps } from "./user.types"
import { USER_FORM_TABS } from "./user.constants"


const useUserForm = ({ mode, user, onSubmit }: UseUserFormProps) => {

    const getTitle = () => {
        switch (mode) {
            case "view":
                return user?.name ?? ""
            case "create":
                return "Create User"
            case "edit":
                return "Edit User"
            default:
                return ""
        }
    }


    const [values, setValues] = useState<UserFormValues>(() => ({
        name: user?.name ?? "",
        username: user?.username ?? "",
        email: user?.email ?? "",
        password: "",
        password_confirmation: "",
    }))

    const [submitError, setSubmitError] = useState<string | null>(null)
    const isViewMode = mode === "view"

    const setValue = (field: keyof UserFormValues, value: string) => {
        setValues((current) => ({ ...current, [field]: value }))
        setSubmitError(null)
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setSubmitError(null)

        try {
        if (mode === "create") {
            await onSubmit({
            name: values.name,
            username: values.username,
            email: values.email,
            password: values.password,
            password_confirmation: values.password_confirmation,
            })
        } else {
            await onSubmit({
            name: values.name,
            username: values.username,
            email: values.email,
            })
        }
        } catch (error) {
        setSubmitError(error instanceof Error ? error.message : "Unable to save the user.")
        }
    }

    const title = getTitle()

    const [activeFormTab, setActiveFormTab] = useState(Object.keys(USER_FORM_TABS)[0])

    const switchFormTab = (tab: string) => {
        setActiveFormTab(tab)
    }

    return {
        values,
        setValue,
        submitError,
        isViewMode,
        handleSubmit,
        title,
        activeFormTab,
        switchFormTab,
    }
}

export default useUserForm
