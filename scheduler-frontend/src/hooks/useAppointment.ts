import { useEffect, useState } from "react"
import { getAppointments } from "../api/appointmentServices"

export const useAppointments = () => {

  const [appointments,setAppointments] = useState<any[]>([])
  const [loading,setLoading] = useState(true)

  const fetchAppointments = async () => {

    try {

      const data = await getAppointments()

      setAppointments(data)

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return {
    appointments,
    loading,
    refresh: fetchAppointments
  }
}