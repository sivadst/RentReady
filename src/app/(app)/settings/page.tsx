"use client";

import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  const handleManageBilling = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold mb-2">Account</h2>
        <p className="text-gray-600 mb-4">{session?.user?.email}</p>

        <div className="flex items-center justify-between py-3 border-t border-gray-100">
          <div>
            <p className="font-medium">Current Plan</p>
            <p className="text-sm text-gray-500 capitalize">{session?.user?.plan || "Free"}</p>
          </div>
          <Button variant={session?.user?.plan === "pro" ? "outline" : "default"} onClick={handleManageBilling} disabled={loading}>
            {session?.user?.plan === "pro" ? "Manage Billing" : "Upgrade to Pro"}
          </Button>
        </div>
      </div>

      <Button variant="destructive" className="w-full" onClick={() => signOut({ callbackUrl: "/login" })}>
        Log out
      </Button>
    </div>
  );
}
