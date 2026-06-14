"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NewPropertyPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    state: "",
    zip: "",
    moveInDate: "",
    depositAmount: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/properties", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/home");
    } else {
      const data = await res.json();
      alert(data.error);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add Property</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div>
          <label className="block text-sm font-medium mb-1">Street Address</label>
          <input required className="w-full p-2 border rounded" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input required className="w-full p-2 border rounded" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">State (2-letter)</label>
            <input required maxLength={2} className="w-full p-2 border rounded uppercase" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Zip Code</label>
            <input required className="w-full p-2 border rounded" value={formData.zip} onChange={e => setFormData({...formData, zip: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Move In Date</label>
            <input type="date" required className="w-full p-2 border rounded" value={formData.moveInDate} onChange={e => setFormData({...formData, moveInDate: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Deposit Amount ($)</label>
          <input type="number" required className="w-full p-2 border rounded" value={formData.depositAmount} onChange={e => setFormData({...formData, depositAmount: e.target.value})} />
        </div>
        <Button type="submit" className="w-full">Save Property</Button>
      </form>
    </div>
  );
}
