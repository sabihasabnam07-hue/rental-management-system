// Shared form for adding and editing a tenant.
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import ImagePicker from "../components/ImagePicker";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useForm } from "../hooks/useForm";
import { tenantService } from "../services/tenantService";
import { toFormData } from "../utils/format";
import { validateTenant } from "../utils/validate";

export default function TenantForm({ tenant }) {
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const initial = Object.fromEntries(["fullName", "email", "phone", "address", "nidNumber"].map((k) => [k, tenant?.[k] ?? ""]));

  const form = useForm(initial, validateTenant, async (values) => {
    const body = toFormData(values, photo, "profileImage");
    const saved = tenant ? await tenantService.update(tenant._id, body) : await tenantService.create(body);
    toast.success(tenant ? "Tenant updated" : "Tenant added");
    navigate(`/tenants/${saved._id}`);
  });

  return (
    <form onSubmit={form.submit} noValidate className="card grid gap-4 sm:grid-cols-2">
      <ReusableInput label="Full name" {...form.field("fullName")} />
      <ReusableInput label="Email" type="email" {...form.field("email")} />
      <ReusableInput label="Phone" type="tel" {...form.field("phone")} />
      <ReusableInput label="NID number" inputMode="numeric" hint="10, 13 or 17 digits" {...form.field("nidNumber")} />
      <ReusableInput label="Address" className="sm:col-span-2" {...form.field("address")} />
      <div className="sm:col-span-2"><ImagePicker label="Tenant photo" current={tenant?.profileImage} file={photo} onChange={setPhoto} /></div>
      <div className="sm:col-span-2"><ErrorMessage message={form.formError} /></div>
      <div className="flex gap-2 sm:col-span-2">
        <ReusableButton type="submit" loading={form.busy}>{tenant ? "Save changes" : "Add tenant"}</ReusableButton>
        <ReusableButton variant="outline" onClick={() => navigate(-1)}>Cancel</ReusableButton>
      </div>
    </form>
  );
}
