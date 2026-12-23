import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// An "Are you sure?" pop-up built on the HTML <dialog> element.
// showModal() keeps keyboard focus inside the dialog, and the Escape key
// closes it, so it is accessible without extra code.
function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  isBusy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open or close the real <dialog> whenever isOpen changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onCancel={(event) => {
        // Escape key: let React decide, so state and the dialog stay in step.
        event.preventDefault();
        if (!isBusy) onCancel();
      }}
    >
      <h2 id="confirm-title">{title}</h2>
      <p id="confirm-message">{message}</p>
      <div className="form-actions">
        <button
          type="button"
          className="button button-danger"
          onClick={onConfirm}
          disabled={isBusy}
        >
          {isBusy ? 'Deleting…' : confirmLabel}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={onCancel}
          disabled={isBusy}
          autoFocus
        >
          Cancel
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
