// Logged-in user's information, with name and photo editing.
import { useState } from "react";
import toast from "react-hot-toast";
import ErrorMessage from "../components/ErrorMessage";
import ImagePicker from "../components/ImagePicker";
import PageHeader from "../components/PageHeader";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { authService } from "../services/authService";
import { formatDate, toFormData } from "../utils/format";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [photo, setPhoto] = useState(null);
  const form = useForm(
    { name: user.name },
    (v) => (v.name.trim().length < 3 ? { name: "Name must be at least 3 characters" } : {}),
    async (values) => {
      setUser(await authService.updateMe(toFormData(values, photo, "profileImage")));
      setPhoto(null);
      toast.success("Profile updated");
    }
  );

  return (
    <>
      <PageHeader title="Profile" subtitle={`Member since ${formatDate(user.createdAt)}`} />
      <form onSubmit={form.submit} noValidate className="card max-w-xl space-y-4">
        <ImagePicker label="Profile photo" current={user.profileImage} file={photo} onChange={setPhoto} />
        <ReusableInput label="Name" {...form.field("name")} />
        <ReusableInput label="Email" value={user.email} disabled readOnly />
        <ReusableInput label="Role" value={user.role} disabled readOnly />
        <ErrorMessage message={form.formError} />
        <ReusableButton type="submit" loading={form.busy}>Save changes</ReusableButton>
      </form>
    </>
  );
}
