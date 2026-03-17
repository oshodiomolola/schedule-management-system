interface ErrorAlertProps {
  message: string;
}

const ErrorAlert = ({ message }: ErrorAlertProps) => {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
      
      {/* Icon */}
      <span className="mt-[2px] text-red-400">
        ⚠️
      </span>

      {/* Message */}
      <span className="leading-5">
        {message}
      </span>
    </div>
  );
};

export default ErrorAlert;