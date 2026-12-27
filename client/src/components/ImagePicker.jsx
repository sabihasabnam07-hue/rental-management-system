// Chooses an image, checks type and size, and shows a preview.
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ImagePicker({ label, current, file, onChange }) {
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pick = (e) => {
    const chosen = e.target.files[0];
    if (!chosen) return onChange(null);
    if (!TYPES.includes(chosen.type) || chosen.size > 2 * 1024 * 1024) {
      e.target.value = "";
      return toast.error("Choose a JPG, PNG or WEBP image up to 2 MB");
    }
    onChange(chosen);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {(preview || current) && <img src={preview || current} alt="Preview" className="h-20 w-28 rounded-lg object-cover" />}
      <label className="text-sm font-medium text-slate-700">
        {label}
        <input type="file" accept={TYPES.join(",")} onChange={pick}
          className="mt-1 block text-sm font-normal file:mr-3 file:rounded-lg file:border-0 file:bg-brand-soft file:px-3 file:py-2 file:font-semibold file:text-brand-dark" />
        <span className="mt-1 block text-xs font-normal text-slate-500">JPG, PNG or WEBP, up to 2 MB</span>
      </label>
    </div>
  );
}
