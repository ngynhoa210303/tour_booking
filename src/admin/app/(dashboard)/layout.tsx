import { AdminSidebar } from "@/components/admin-sidebar";
import { AdminToastProvider } from "@/components/admin-toast";
import { AdminRoleGuard } from "@/components/admin-role-guard";
import { AdminAuthProvider } from "@/components/admin-auth-provider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthProvider>
      <AdminToastProvider>
        <div className="flex min-h-screen bg-[#f1f5f9] dark:bg-slate-950">
          <AdminSidebar />
          <div className="flex min-h-screen min-w-0 flex-1 flex-col">
            <AdminRoleGuard>{children}</AdminRoleGuard>
          </div>
        </div>
      </AdminToastProvider>
    </AdminAuthProvider>
  );
}
