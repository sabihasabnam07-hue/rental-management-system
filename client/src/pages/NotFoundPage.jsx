// 404 page.
import ReusableButton from "../components/ReusableButton";

export default function NotFoundPage() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mb-6 mt-2 text-xl font-bold">This page does not exist</h1>
      <ReusableButton to="/">Go to home</ReusableButton>
    </div>
  );
}
