import { useEffect, useMemo, useState } from "react";
import { updateAppointment } from "../../api/appointmentServices";
import { useNavigate, useParams } from "react-router-dom";
import { getAppointments } from "../../api/appointmentServices";
import ErrorAlert from "../common/ErrorAlert";

const EditAppointmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadAppointment = async () => {
      if (!id) {
        setError("Appointment ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const appointments = await getAppointments();
        const appt = appointments.find((item) => item.id === id);

        if (!appt) {
          setError("Appointment not found.");
          setLoading(false);
          return;
        }

        setTitle(appt.title || "");
        setDescription(appt.description || "");
        setStartTime(formatForDateTimeLocal(appt.startTime));
        setEndTime(formatForDateTimeLocal(appt.endTime));
      } catch (err: any) {
        setError(err?.message || "Failed to load appointment.");
      } finally {
        setLoading(false);
      }
    };

    loadAppointment();
  }, [id]);

  const isInvalidRange = useMemo(() => {
    if (!startTime || !endTime) return false;
    return new Date(endTime) <= new Date(startTime);
  }, [startTime, endTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) {
      setError("Appointment ID is missing.");
      return;
    }

    setError("");

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!startTime || !endTime) {
      setError("Please select both start and end time.");
      return;
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setError("End time must be later than start time.");
      return;
    }

    try {
      setSubmitting(true);

      await updateAppointment(
        id,
        title.trim(),
        description.trim(),
        startTime,
        endTime
      );

      navigate("/");
    } catch (err: any) {
      setError(err?.message || "Failed to update appointment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-300 shadow-lg">
        Loading appointment...
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-left"
    >
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
          Scheduler
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">
          Edit Appointment
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Update the title, description, and schedule for this appointment.
        </p>
      </div>

      {error && (
        <div className="mb-4">
          <ErrorAlert message={error} />
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Product Review"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Add a short description"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Start Time
            </label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              End Time
            </label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
        </div>

        {isInvalidRange && (
          <p className="text-sm text-red-300">
            End time must be later than start time.
          </p>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Updating..." : "Update Appointment"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex-1 rounded-xl border border-slate-700 px-4 py-3 font-medium text-slate-200 transition hover:bg-slate-800"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditAppointmentForm;

function formatForDateTimeLocal(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}