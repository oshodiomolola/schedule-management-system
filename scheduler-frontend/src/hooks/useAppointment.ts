import { useEffect, useState } from "react";
import { getAppointments } from "../api/appointmentServices";
import type { Appointment } from "../types/appointment";

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getAppointments();
      setAppointments(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    loading,
    error,
    refresh: fetchAppointments,
  };
};