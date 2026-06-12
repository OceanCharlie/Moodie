import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "SignIn",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return <div className={inter.className}>{children}</div>;
}
