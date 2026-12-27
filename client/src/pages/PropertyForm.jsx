// Shared form for adding and editing a property.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ErrorMessage from "../components/ErrorMessage";
import ImagePicker from "../components/ImagePicker";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useForm } from "../hooks/useForm";
import { propertyService } from "../services/propertyService";
import { toFormData } from "../utils/format";
import { validateProperty } from "../utils/validate";

const FIELDS = ["title", "description", "propertyType", "address", "city", "rentAmount", "bedrooms", "bathrooms", "area"];

export default function PropertyForm({ property }) {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const initial = Object.fromEntries(FIELDS.map((k) => [k, property?.[k] != null ? String(property[k]) : ""]));
  initial.propertyType ||= "Apartment";
  initial.amenities = property?.amenities.join(", ") ?? "";
  initial.status = property?.status ?? "Available";

  const form = useForm(initial, validateProperty, async (values) => {
    const { status, ...rest } = values;
    const body = toFormData(status === "Rented" ? rest : values, image, "image");
    const saved = property ? await propertyService.update(property._id, body) : await propertyService.create(body);
    toast.success(property ? "Property updated" : "Property added");
    navigate(`/properties/${saved._id}`);
  });

  return (
    <form onSubmit={form.submit} noValidate className="card grid gap-4 sm:grid-cols-6">
      <ReusableInput className="sm:col-span-4" label="Title" {...form.field("title")} />
      <ReusableInput className="sm:col-span-2" label="Type" as="select" {...form.field("propertyType")}>
        {["Apartment", "House", "Room", "Commercial"].map((t) => <option key={t}>{t}</option>)}
      </ReusableInput>
      <ReusableInput className="sm:col-span-6" label="Description" as="textarea" rows={4} {...form.field("description")} />
      <ReusableInput className="sm:col-span-4" label="Address" {...form.field("address")} />
      <ReusableInput className="sm:col-span-2" label="City" {...form.field("city")} />
      <ReusableInput className="sm:col-span-3" label="Monthly rent (৳)" type="number" min="1" {...form.field("rentAmount")} />
      <ReusableInput className="sm:col-span-3" label="Area (sq ft)" type="number" min="1" {...form.field("area")} />
      <ReusableInput className="sm:col-span-2" label="Bedrooms" type="number" min="0" {...form.field("bedrooms")} />
      <ReusableInput className="sm:col-span-2" label="Bathrooms" type="number" min="0" {...form.field("bathrooms")} />
      {initial.status === "Rented"
        ? <ReusableInput className="sm:col-span-2" label="Status" value="Rented" disabled readOnly />
        : (
          <ReusableInput className="sm:col-span-2" label="Status" as="select" {...form.field("status")}>
            <option>Available</option><option>Maintenance</option>
          </ReusableInput>
        )}
      <ReusableInput className="sm:col-span-6" label="Amenities" hint="Separate with commas, for example: Lift, Gas, Parking" {...form.field("amenities")} />
      <div className="sm:col-span-6"><ImagePicker label="Property photo" current={property?.image} file={image} onChange={setImage} /></div>
      <div className="sm:col-span-6"><ErrorMessage message={form.formError} /></div>
      <div className="flex gap-2 sm:col-span-6">
        <ReusableButton type="submit" loading={form.busy}>{property ? "Save changes" : "Add property"}</ReusableButton>
        <ReusableButton variant="outline" onClick={() => navigate(-1)}>Cancel</ReusableButton>
      </div>
    </form>
  );
}
