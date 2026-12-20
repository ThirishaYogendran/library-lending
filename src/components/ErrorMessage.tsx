interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// A friendly error box. role="alert" makes screen readers read it at once.
// If onRetry is given, a "Try again" button is shown.
function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="message message-error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
