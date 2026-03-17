import type { Appointment } from "../../types/appointment";
import { useNavigate } from "react-router-dom";

interface Props {
  appointment: Appointment;
  onDelete: (id: string) => void;
}

const AppointmentCard = ({ appointment, onDelete }: Props) => {
  const navigate = useNavigate();

  const start = new Date(appointment.startTime);
  const end = new Date(appointment.endTime);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg transition hover:border-slate-700 hover:shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="text-left">
          <h3 className="text-xl font-semibold text-white">
            {appointment.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {appointment.description || "No description provided."}
          </p>
        </div>

        <div className="shrink-0 rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-3 text-left">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-300">
            Schedule
          </p>
          <p className="mt-2 text-sm text-slate-200">
            {start.toLocaleDateString()} <br />
            <span className="text-slate-400">
              {start.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              -{" "}
              {end.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => navigate(`/edit/${appointment.id}`)}
          className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-500 hover:bg-violet-500/10 hover:text-white"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(appointment.id)}
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default AppointmentCard;