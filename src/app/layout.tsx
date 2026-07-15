import React from "react";
import "@/app/globals.css";
import AdminSidebar from "@/components/shared/sidebar";
import AdminNavbar from "@/components/shared/navbar";
import { headers } from "next/headers";

export const metadata = {
  title: "Karsa Kitchen Workspace",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const currentPath = headersList.get("x-invoke-path") || "";
  const isLoginPage = currentPath.startsWith("/login");

  if (isLoginPage) {
    return (
      <html lang="en">
        <body className="bg-stone-950 m-0 p-0 antialiased font-sans">
          {children}
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      {/* Background is now a soft gray/stone tone, completely separated from sidebar color */}
      <body className="min-h-screen bg-stone-100 text-stone-900 flex font-sans antialiased m-0 p-0">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <AdminNavbar />
          <main className="p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}