"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Camera, ShieldAlert, BookOpen } from "lucide-react";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetch("/api/properties")
        .then((res) => res.json())
        .then((data) => {
          setProperties(data);
          setLoading(false);
        });
    }
  }, [status, router]);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Properties</h1>
        {properties.length === 0 || session?.user?.plan === "pro" ? (
          <Link href="/property/new">
            <Button size="sm"><Plus className="w-4 h-4 mr-2" /> Add Property</Button>
          </Link>
        ) : null}
      </div>

      {properties.length === 0 ? (
        <div className="text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-500 mb-4">You haven't added a property yet.</p>
          <Link href="/property/new">
            <Button>Get Started</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {properties.map((property) => (
            <div key={property.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold">{property.address}</h2>
              <p className="text-sm text-gray-500">{property.city}, {property.state}</p>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <Link href={`/property/${property.id}/rooms`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Camera className="w-4 h-4 mr-2" />
                    Rooms
                  </Button>
                </Link>
                <Link href={`/property/${property.id}/issues`}>
                  <Button variant="outline" className="w-full justify-start">
                    <ShieldAlert className="w-4 h-4 mr-2" />
                    Issues
                  </Button>
                </Link>
                <Link href="/ai/chat">
                  <Button variant="secondary" className="w-full justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Rights Chat
                  </Button>
                </Link>
                <Link href={`/export/${property.id}`}>
                  <Button variant="secondary" className="w-full justify-start">
                    Export PDF
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
