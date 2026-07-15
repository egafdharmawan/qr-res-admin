import React from "react";
import { redirect } from "next/navigation";
import { authenticateAdminCredentials, createAdminSession, verifyAdminSession } from "@/db/action/auth";

export default async function AdminLoginPage() {
  const hasActiveSession = await verifyAdminSession();
  if (hasActiveSession) {
    redirect("/");
  }

  async function handleLoginSubmission(formData: FormData) {
    "use server";
    
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    if (!username || !password) {
      redirect("/login?error=missing_fields");
    }

    const isValid = await authenticateAdminCredentials(username, password);
    
    if (!isValid) {
      redirect("/login?error=invalid_credentials");
    }

    await createAdminSession(username);
    redirect("/");
  }

  return (
    <div className="fixed inset-0 z-50 bg-stone-950 flex items-center justify-center w-full h-full p-6">
      <div className="max-w-md w-full bg-stone-900 border border-stone-800 rounded-lg p-8 shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 block">
            Workspace Access
          </span>
          <h1 className="text-2xl font-black uppercase tracking-[0.15em] text-white">
            Admin Workspace
          </h1>
          <p className="text-stone-400 text-[11px] tracking-wide max-w-xs mx-auto">
            Sign in with your workspace credentials to manage live orders, menu availability, and table records.
          </p>
        </div>

        <form action={handleLoginSubmission} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block">
              Username
            </label>
            <input
              type="text"
              name="username"
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-lg text-xs text-stone-100 px-4 py-3 outline-none focus:border-amber-600 transition-colors"
              placeholder="Enter username"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-lg text-xs text-stone-100 px-4 py-3 outline-none focus:border-amber-600 transition-colors"
              placeholder="Enter password"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold uppercase tracking-[0.25em] py-4 transition-colors font-mono rounded-lg shadow-md"
            >
              Sign In to Workspace
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}