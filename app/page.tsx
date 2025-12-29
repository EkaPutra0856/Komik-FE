import { redirect } from "next/navigation"

export default function Page() {
  // Root now redirects to guest area — pages have been reorganized.
  redirect("/guest")
}
