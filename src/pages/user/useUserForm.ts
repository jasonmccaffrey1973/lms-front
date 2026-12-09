import { useState } from "react"
import type { FormEvent } from "react"
import type { UserFormValues, UseUserFormProps, UserFormTab, UserPhoneNumber, UserPhysicalAddress } from "./user.types"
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
        firstName: user?.givenName ?? "",
        lastName: user?.familyName ?? "",
        username: user?.username ?? "",
        email: user?.email ?? "",
        password: "",
        password_confirmation: "",
    })

    /** ----------------------------------------------------------------------------------------
     * Get the initial values for the form based on the current user.
     ** ---------------------------------------------------------------------------------------- */
    const valuesKey = `${mode}:${user?.givenName ?? ""}:${user?.familyName ?? ""}:${user?.username ?? ""}:${user?.email ?? ""}`

    const getTitle = () => {
        switch (mode) {
            case "view":
                return user?.givenName + " " + (user?.familyName ?? "")
            case "create":
                return "Create User"
            case "edit":
                return "Edit User - " + (user?.givenName + " " + (user?.familyName ?? ""))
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

        const parseJsonArray = <T>(fieldName: string, value: string | undefined): T[] | undefined => {
            if (value === undefined) {
                return undefined
            }

            if (value.trim().length === 0) {
                return []
            }

            let parsed: unknown
            try {
                parsed = JSON.parse(value)
            } catch {
                throw new Error(`The value for ${fieldName} is not valid JSON.`)
            }

            if (!Array.isArray(parsed)) {
                throw new Error(`The value for ${fieldName} must be a JSON array.`)
            }

            return parsed as T[]
        }

        const getOptionalField = (fieldName: string): string | undefined => {
            if (!formData.has(fieldName)) {
                return undefined
            }

            return toOptionalString(formData.get(fieldName))
        }

        const profilePhone = getOptionalField("profile_phone")
        const profilePhoneNumbers = getOptionalField("profile_phone_numbers")
        const profileAddresses = getOptionalField("profile_addresses")
        const profileTimezone = getOptionalField("profile_timezone")
        const profileLocale = getOptionalField("profile_locale")
        const profileCommunicationPreference = getOptionalField("profile_communication_preference")
        const accountStatus = getOptionalField("account_is_active")
        const accountSuspensionReason = getOptionalField("account_suspension_reason")
        const adminNotes = getOptionalField("admin_notes")
        const roleIds = formData.has("role_ids")
            ? formData
                .getAll("role_ids")
                .map((value) => (typeof value === "string" ? value : ""))
                .filter((value) => Boolean(value))
            : undefined

        try {
        if (mode === "create") {
            await onSubmit({
            firstName: values.firstName,
            lastName: values.lastName,
            profilePhone,
            name: `${values.firstName} ${values.lastName}`.trim(),
            username: values.username,
            email: values.email,
            password: values.password,
            password_confirmation: values.password_confirmation,
            })
        } else {
            const parsedPhoneNumbers = parseJsonArray<UserPhoneNumber>("profile_phone_numbers", profilePhoneNumbers)
            const parsedAddresses = parseJsonArray<UserPhysicalAddress>("profile_addresses", profileAddresses)

            await onSubmit({
            firstName: values.firstName,
            lastName: values.lastName,
            username: values.username,
            email: values.email,
            profilePhone,
            name: `${values.firstName} ${values.lastName}`.trim(),
            profilePhoneNumbers: parsedPhoneNumbers,
            profileAddresses: parsedAddresses,
            profileTimezone,
            profileLocale,
            profileCommunicationPreference,
            accountIsActive: accountStatus === undefined ? undefined : accountStatus === "active",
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
