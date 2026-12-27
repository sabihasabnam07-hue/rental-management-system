// All accounts (admin only).
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useAxios } from "../hooks/useAxios";
import { userService } from "../services/userService";

export default function UsersPage() {
  const { data, loading, error, reload } = useAxios(userService.list);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Accounts" subtitle={`${data.length} registered`} />
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b"><th className="py-2">Name</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>
            {data.map((u) => (
              <tr key={u._id} className="border-b last:border-0">
                <td className="py-2 pr-4">{u.name}</td><td className="pr-4">{u.email}</td><td className="capitalize">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
