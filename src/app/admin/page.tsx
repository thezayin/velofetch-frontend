import type { Metadata } from "next";
import { AdminDlqScreen } from "@/presentation/admin-dlq/components/AdminDlqScreen";

export const metadata: Metadata = {
  title: "Admin DLQ — VeloFetch",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDlqScreen />;
}
