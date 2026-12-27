// Password field with a show/hide toggle, built on ReusableInput.
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import ReusableInput from "./ReusableInput";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  return (
    <ReusableInput
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button type="button" onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="rounded-md p-1.5 text-slate-500 transition hover:text-navy">
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
}
