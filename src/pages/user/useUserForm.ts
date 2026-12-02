import { useState } from "react"
import type { FormEvent } from "react"
import type { UserFormValues, UseUserFormProps, UserFormTab } from "./user.types"
import { USER_FORM_TAB_KEYS } from "./user.constants"

/** ============================================================================================
 * @param param0 The props for the user form hook, including mode, user, and onSubmit callback.
 * @param mode The mode of the form, either "create", "edit", or "view".
 * @param user The user object to populate the form with when editing or viewing.
 * @param onSubmit The callback function to handle form submission.
 * 
 * @returns The user form values, the form errors, and the handlers for updating values and submitting the form.
 ** ============================================================================================ */
const useUserForm = ({ mode, user, onSubmit }: UseUserFormProps) => {
    const getInitialValues = (): UserFormValues => ({
        name: user?.name ?? "",
        username: user?.username ?? "",
        email: user?.email ?? "",
        password: "",
        password_confirmation: "",
    })

    /** ----------------------------------------------------------------------------------------
     * Get the initial values for the form based on the current user.
     ** ---------------------------------------------------------------------------------------- */
    const valuesKey = `${mode}:${user?.name ?? ""}:${user?.username ?? ""}:${user?.email ?? ""}`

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

    /** ----------------------------------------------------------------------------------------
     * Get the title for the form based on the current mode.
     ** ---------------------------------------------------------------------------------------- */
    const [valuesState, setValuesState] = useState<{ key: string, values: UserFormValues }>(() => ({
        key: valuesKey,
        values: getInitialValues(),
    }))

    /** ----------------------------------------------------------------------------------------
     * Get the current values for the form, falling back to the initial values if the key 
     * has changed.
     ** ---------------------------------------------------------------------------------------- */
    const values = valuesState.key === valuesKey ? valuesState.values : getInitialValues()

    /** ----------------------------------------------------------------------------------------
     * Get the current error message for the form submission, falling back to null if the key
     * has changed.
     ** ---------------------------------------------------------------------------------------- */
    const [submitErrorState, setSubmitErrorState] = useState<{ key: string, message: string | null }>({
        key: valuesKey,
        message: null,
    })

    /** ----------------------------------------------------------------------------------------
     * Determine if the form is in view mode.
     ** ---------------------------------------------------------------------------------------- */
    const submitError = submitErrorState.key === valuesKey ? submitErrorState.message : null

    /** ----------------------------------------------------------------------------------------
     * Determine if the form is in view mode.
     ** ---------------------------------------------------------------------------------------- */
    const isViewMode = mode === "view"

    /** ----------------------------------------------------------------------------------------
     * Set the value for a specific field in the form.
     ** ---------------------------------------------------------------------------------------- */
    const setValue = (field: keyof UserFormValues, value: string) => {
        setValuesState((current) => {
            const currentValues = current.key === valuesKey ? current.values : getInitialValues()
            return {
                key: valuesKey,
                values: { ...currentValues, [field]: value },
            }
        })
        setSubmitErrorState({ key: valuesKey, message: null })
    }

    /** ----------------------------------------------------------------------------------------
     * Handle the form submission.
     ** ---------------------------------------------------------------------------------------- */
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setSubmitErrorState({ key: valuesKey, message: null })
        const formData = new FormData(event.currentTarget)

        const toOptionalString = (value: FormDataEntryValue | null): string | undefined => {
            if (typeof value !== "string") {
                return undefined
            }
            const trimmed = value.trim()
            return trimmed.length > 0 ? trimmed : ""
        }

        const profilePhone = toOptionalString(formData.get("profile_phone"))
        const profileTimezone = toOptionalString(formData.get("profile_timezone"))
        const profileLocale = toOptionalString(formData.get("profile_locale"))
        const profileCommunicationPreference = toOptionalString(formData.get("profile_communication_preference"))
        const accountStatus = toOptionalString(formData.get("account_is_active"))
        const accountSuspensionReason = toOptionalString(formData.get("account_suspension_reason"))
        const adminNotes = toOptionalString(formData.get("admin_notes"))
        const roleIds = formData
            .getAll("role_ids")
            .map((value) => (typeof value === "string" ? value : ""))
            .filter((value) => Boolean(value))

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
            profilePhone,
            profileTimezone,
            profileLocale,
            profileCommunicationPreference,
            accountIsActive: accountStatus === "active",
            accountSuspensionReason,
            adminNotes,
            roleIds,
            })
        }
        } catch (error) {
        setSubmitErrorState({
            key: valuesKey,
            message: error instanceof Error ? error.message : "Unable to save the user.",
        })
        }
    }

    /** ----------------------------------------------------------------------------------------
     * Get the title for the form based on the mode.
     ** ---------------------------------------------------------------------------------------- */
    const title = getTitle()

    /** ----------------------------------------------------------------------------------------
     * Get the currently active form tab.
     ** ---------------------------------------------------------------------------------------- */
    const [activeFormTab, setActiveFormTab] = useState<UserFormTab>(USER_FORM_TAB_KEYS.LOGIN_INFORMATION)

    /** ----------------------------------------------------------------------------------------
     * Switch the currently active form tab.
     ** ---------------------------------------------------------------------------------------- */
    const switchFormTab = (tab: UserFormTab) => {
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
