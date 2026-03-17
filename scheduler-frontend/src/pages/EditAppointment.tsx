import EditAppointmentForm from "../components/appointments/EditAppointmentForm";

const EditAppointment = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 bg-slate-950">
      <div className="w-full max-w-xl">
        <EditAppointmentForm />
      </div>
    </div>
  );
};

export default EditAppointment;