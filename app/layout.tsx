import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/useAuth";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "StudySync – Academic Accountability Network",
  description:
    "Find study partners, set accountability contracts, and level up your XP with AI-powered study tools.",
};
// app/layout.tsx

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50 text-slate-900">
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
         <SiteNavbar />
            <main className="flex-1 flex flex-col">
              {children}
            </main>
         <SiteFooter />
          </div>

          {/* react-toastify container (only once) */}
          <ToastContainer
            position="bottom-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </AuthProvider>
      </body>
    </html>
  );
}