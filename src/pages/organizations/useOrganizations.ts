import { useState } from "react"

const useOrganizations = () => {
    const [organizations, setOrganizations] = useState([])
    const [selectedOrganization, setSelectedOrganization] = useState('')
    const getOrganizations = async () => {
        try {
            const response = await fetch("/api/organizations")
            const data = await response.json()
            setOrganizations(data)
        } catch (error) {
            console.error("Failed to fetch organizations:", error)
        }
    }
    getOrganizations()


  return {
    organizations,
    setOrganizations,
    selectedOrganization,
    setSelectedOrganization
  }
}

export default useOrganizations