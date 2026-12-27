// Add a tenant.
import PageHeader from "../components/PageHeader";
import TenantForm from "./TenantForm";

export default function AddTenantPage() {
  return (
    <>
      <PageHeader title="Add tenant" />
      <TenantForm />
    </>
  );
}
