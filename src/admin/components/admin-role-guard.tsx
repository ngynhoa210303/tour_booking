"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { useAdminAuth } from "@/components/admin-auth-provider";

const ADMIN_ONLY_PREFIXES = ["/vouchers", "/users/", "/staff", "/suppliers"];

export function AdminRoleGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { role, loading } = useAdminAuth();

  const isAdminOnlyRoute = ADMIN_ONLY_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (loading && isAdminOnlyRoute && role !== "ADMIN") {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-sm text-slate-500">
        Đang kiểm tra quyền truy cập...
      </div>
    );
  }

  const isRestrictedForStaff = role !== "ADMIN" && isAdminOnlyRoute;

  if (isRestrictedForStaff) {
    return (
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-sm dark:border-amber-900/40 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
            Không có quyền truy cập
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Chức năng này chỉ dành cho <strong>Quản trị viên (ADMIN)</strong>. Tài khoản Nhân viên (STAFF) không được phép truy cập.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            Quay về Tổng quan
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
