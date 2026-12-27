// Form values, field errors and submit state, shared by every form.
import { useState } from "react";
import toast from "react-hot-toast";
import { errorMessage } from "../services/api";

export function useForm(initial, validate, onSubmit) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((x) => ({ ...x, [name]: undefined }));
  };

  // Props for an input: <ReusableInput {...field("title")} />
  const field = (name) => ({ name, value: values[name], onChange: change, error: errors[name] });

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setErrors(err.response?.data?.errors ?? {});
      setFormError(errorMessage(err));
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return { values, setValues, field, submit, busy, formError };
}
