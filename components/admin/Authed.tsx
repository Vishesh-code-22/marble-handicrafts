// components/admin/Authed.tsx
import { requireAdmin } from "@/lib/auth/requireAdmin";
import type { ReactNode } from "react";

// Nothing passed as children renders until requireAdmin() succeeds,
// because React only renders `children` once this component returns them.
export default async function Authed({ children }: { children: ReactNode }) {
    await requireAdmin();
    return <>{children}</>;
}
