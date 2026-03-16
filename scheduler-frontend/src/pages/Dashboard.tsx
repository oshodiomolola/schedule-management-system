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
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Schedule</h1>

      <Link to="/create">
        <button className="bg-blue-600 text-white px-4 py-2 rounded mb-4 hover:bg-blue-700">
          Create Appointment
        </button>
      </Link>

      <AppointmentList
        appointments={appointments}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Dashboard;
