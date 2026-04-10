import { redirect } from "next/navigation";

export const metadata = {
  title: "MK Technologies",
  description: "MK Technologies corporate website",
};

export default function ResetPassword() {
  redirect("/");
}
