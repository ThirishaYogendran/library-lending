interface LoadingSpinnerProps {
  label?: string;
}

// Shown while data is loading. role="status" makes screen readers
// announce the message without moving the user's focus.
function LoadingSpinner({ label = 'Loading…' }: LoadingSpinnerProps) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default LoadingSpinner;
