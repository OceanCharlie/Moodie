import type { Metadata } from "next";
import { ClientLayout } from "./explore/components/clientLayout";

export const metadata: Metadata = {
    title: "Dashboard",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return <ClientLayout>{children}</ClientLayout>;
}
