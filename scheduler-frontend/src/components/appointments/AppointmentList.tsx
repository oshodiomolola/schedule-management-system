import { useState } from "react";
import { updateAppointment } from "../../api/appointmentServices";
import type { Appointment } from "../../types/appointment";
import ErrorAlert from "../common/ErrorAlert";

interface Props {
  appointments: Appointment[];
  onDelete: (id: string) => Promise<void>;
}

export default function AppointmentList({ appointments, onDelete }: Props) {
  const [editing, setEditing] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStart, setEditStart] = useState("");
  const [editEnd, setEditEnd] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleEdit = (appt: Appointment) => {
    setError("");
    setEditing(appt.id);
    setEditTitle(appt.title);
    setEditDescription(appt.description);
    setEditStart(appt.startTime);
    setEditEnd(appt.endTime);
  };

  const handleCancel = () => {
    setEditing(null);
    setError("");
    setEditTitle("");
    setEditDescription("");
    setEditStart("");
    setEditEnd("");
  };

  const handleUpdate = async () => {
    if (!editing) return;

    if (!editTitle.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!editStart || !editEnd) {
      setError("Please select both start and end time.");
      return;
    }

    if (new Date(editEnd) <= new Date(editStart)) {
      setError("End time must be later than start time.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateAppointment(
        editing,
        editTitle.trim(),
        editDescription.trim(),
        editStart,
        editEnd
      );

      setEditing(null);
      window.location.reload();
    } catch (err: any) {
      setError(err?.message || "Conflict or error updating appointment");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await onDelete(id);
    } catch (err: any) {
      setError(err?.message || "Failed to delete appointment");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mt-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="text-left">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            Overview
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">Appointments</h2>
        </div>
      </div>

      {error && (
        <div className="mb-4">
          <ErrorAlert message={error} />
        </div>
      )}

      {appointments.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-lg">
          <p className="text-lg font-medium text-white">No appointments yet</p>
          <p className="mt-2 text-sm text-slate-400">
            Create your first appointment to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {appointments.map((appt) => (
            <div
              key={appt.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg transition hover:border-slate-700 hover:shadow-xl"
            >
              {editing === appt.id ? (
                <div className="space-y-4 text-left">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Title
                    </label>
                    <input
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Start Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      value={editStart}
                      onChange={(e) => setEditStart(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      End Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      value={editEnd}
                      onChange={(e) => setEditEnd(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
                      onClick={handleUpdate}
                      disabled={saving}
                    >
                      {saving ? "Saving..." : "Save"}
                    </button>
                    <button
                      className="flex-1 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-left">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {appt.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {appt.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-violet-300">
                      Schedule
                    </p>
                    <p className="mt-2 text-sm text-slate-200">
                      {new Date(appt.startTime).toLocaleString()}
                    </p>
                    <p className="text-sm text-slate-400">
                      to {new Date(appt.endTime).toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-500 hover:bg-violet-500/10 hover:text-white"
                      onClick={() => handleEdit(appt)}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-60"
                      onClick={() => handleDelete(appt.id)}
                      disabled={deletingId === appt.id}
                    >
                      {deletingId === appt.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}