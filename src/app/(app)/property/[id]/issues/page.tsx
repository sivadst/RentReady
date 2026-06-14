"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, AlertTriangle } from "lucide-react";

export default function IssuesPage() {
  const { id } = useParams();
  const [issues, setIssues] = useState<any[]>([]);

  useEffect(() => {
    fetch(`/api/issues?propertyId=${id}`)
      .then(res => res.json())
      .then(data => setIssues(data));
  }, [id]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Issue Log</h1>
        <Link href={`/property/${id}/issues/new`}>
          <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Log Issue</Button>
        </Link>
      </div>

      <div className="space-y-4">
        {issues.length === 0 ? (
          <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-500">No issues reported yet.</p>
          </div>
        ) : (
          issues.map(issue => (
            <div key={issue.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{issue.title}</h3>
                  <p className="text-sm text-gray-500">{issue.location}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full flex items-center ${
                  issue.severity === 'urgent' ? 'bg-red-100 text-red-800' :
                  issue.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                  issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  {issue.severity}
                </span>
              </div>
              <p className="mt-2 text-sm">{issue.description}</p>
              <div className="mt-3 text-xs text-gray-500">
                {issue.reportedToLandlord ? `Reported to landlord on ${new Date(issue.reportedAt).toLocaleDateString()}` : "Not reported to landlord yet"}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
