"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ExportPage() {
  const { propertyId } = useParams();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Evidence Report</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
        <p className="text-gray-600 mb-6">
          Generate a court-ready PDF containing all your logged room conditions,
          timestamped photos, and maintenance issues.
        </p>
        <a href={`/api/export/${propertyId}`} target="_blank" rel="noreferrer">
          <Button size="lg" className="w-full">
            <Download className="w-5 h-5 mr-2" /> Download PDF
          </Button>
        </a>
      </div>
    </div>
  );
}
