import { redirect } from "next/navigation";

// Temporary root stub: content lives at /ru (Russian) and /ua (Ukrainian).
// "/" still redirects to /ru; it should become a real locale picker.
// It sits in the (ru) group only because every route needs a root layout.
export default function Page() {
  redirect("/ru");
}
