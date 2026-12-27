// Button that asks for confirmation, runs the action and shows the result.
import { Trash2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { errorMessage } from "../services/api";
import ConfirmModal from "./ConfirmModal";
import ReusableButton from "./ReusableButton";

export default function DeleteButton({ label = "Delete", title, message, success, action, onDone }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await action();
      toast.success(success);
      setOpen(false);
      onDone();
    } catch (err) {
      toast.error(errorMessage(err));
      setOpen(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <ReusableButton variant="outline" icon={Trash2} className="!text-red-600" onClick={() => setOpen(true)}>{label}</ReusableButton>
      <ConfirmModal open={open} title={title} message={message} confirmLabel={label} busy={busy}
        onConfirm={confirm} onCancel={() => setOpen(false)} />
    </>
  );
}
