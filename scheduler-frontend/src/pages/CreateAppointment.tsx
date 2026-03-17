import AppointmentForm from "../components/appointments/AppointmentForm"

const CreateAppointment = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 bg-slate-950">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl p-8">
        <div className="mb-8 text-left">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            Scheduler
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Create Appointment
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Add a new appointment with a title, description, and time range.
          </p>
        </div>

        <AppointmentForm />
      </div>
    </div>
  )
}


export default CreateAppointment