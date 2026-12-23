"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { apiGet } from "@/lib/admin-api";
import { getStoredUserRole } from "@/lib/client-auth";

export type AdminRole = "ADMIN" | "STAFF" | "USER" | null;

type MeResponse = {
  id: number;
  email: string;
  role: "ADMIN" | "STAFF" | "USER";
  firstName?: string | null;
  lastName?: string | null;
};

type AdminAuthContextValue = {
  role: AdminRole;
  loading: boolean;
};

const AdminAuthContext = createContext<AdminAuthContextValue>({
  role: null,
  loading: true,
});

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<AdminRole>(() => getStoredUserRole());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await apiGet<MeResponse>("/auth/me");
      if (cancelled) return;
      if (res.ok && res.data?.role) {
        setRole(res.data.role);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AdminAuthContext.Provider value={{ role, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
