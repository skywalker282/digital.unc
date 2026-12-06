import { redirect } from "next/navigation";

export default function MyUncLoginRedirect() {
  redirect("/fr/app/login");
}
