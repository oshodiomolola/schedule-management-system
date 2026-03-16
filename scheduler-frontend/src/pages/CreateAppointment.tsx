import AppointmentForm from "../components/appointments/AppointmentForm"

const CreateAppointment = () => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-[var(--text-h)]">
        Create Appointment
      </h2>
      <div className="bg-[var(--bg)] border border-[var(--border)] rounded-lg p-6 shadow-sm">
        <AppointmentForm />
      </div>
    </div>
  )
}


export default CreateAppointment