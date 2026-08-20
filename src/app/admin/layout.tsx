import type { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { authConfigured } from "@/lib/auth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell authEnabled={authConfigured()}>{children}</AdminShell>;
}
