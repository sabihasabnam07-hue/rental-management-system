// "Are you sure?" dialog. Uses the native <dialog>, so focus and the Escape key work.
import { useEffect, useRef } from "react";
import ReusableButton from "./ReusableButton";

export default function ConfirmModal({ open, title, message, confirmLabel, busy, onConfirm, onCancel }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} onClose={onCancel} className="w-[min(26rem,92vw)] rounded-2xl p-6 backdrop:bg-navy/60">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <ReusableButton variant="outline" onClick={onCancel}>Go back</ReusableButton>
        <ReusableButton variant="danger" loading={busy} onClick={onConfirm}>{confirmLabel}</ReusableButton>
      </div>
    </dialog>
  );
}
