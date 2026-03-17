import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAppointments, deleteAppointment } from "../api/appointmentServices";
import type { Appointment } from "../types/appointment";
import AppointmentList from "../components/appointments/AppointmentList";

const Dashboard = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const loadAppointments = async () => {
    try {
      const data = await getAppointments();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to load appointments:", error);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteAppointment(id);
      loadAppointments();
    } catch (error) {
      alert("Error deleting appointment");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div className="text-left">
            <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
              Scheduler
            </p>

            <h1 className="mt-2 text-4xl font-bold text-white">
              My Schedule
            </h1>

            <p className="mt-2 text-slate-400">
              Manage your appointments and stay organized.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500 shadow-lg shadow-violet-500/20"
          >
            + Create Appointment
          </Link>
        </div>

        {/* Content */}
        <AppointmentList
          appointments={appointments}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Dashboard;