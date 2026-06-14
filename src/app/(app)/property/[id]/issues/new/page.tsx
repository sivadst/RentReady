"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NewIssuePage() {
  const { id } = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    severity: "medium",
    reportedToLandlord: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/issues", {
      method: "POST",
      body: JSON.stringify({ ...formData, propertyId: id }),
    });

    if (res.ok) {
      router.push(`/property/${id}/issues`);
    } else {
      alert("Failed to create issue");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Log New Issue</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div>
          <label className="block text-sm font-medium mb-1">Issue Title</label>
          <input required className="w-full p-2 border rounded" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Leaking faucet" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Location / Room</label>
          <input className="w-full p-2 border rounded" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. Kitchen sink" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea required className="w-full p-2 border rounded h-24" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Describe the issue..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Severity</label>
          <select className="w-full p-2 border rounded" value={formData.severity} onChange={e => setFormData({...formData, severity: e.target.value})}>
            <option value="low">Low (Cosmetic, minor)</option>
            <option value="medium">Medium (Annoying, but usable)</option>
            <option value="high">High (Needs repair soon)</option>
            <option value="urgent">Urgent (Habitability/safety issue)</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <input type="checkbox" id="reported" checked={formData.reportedToLandlord} onChange={e => setFormData({...formData, reportedToLandlord: e.target.checked})} />
          <label htmlFor="reported" className="text-sm">I have already reported this to the landlord</label>
        </div>

        <Button type="submit" className="w-full">Save Issue</Button>
      </form>
    </div>
  );
}
