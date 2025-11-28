"use client";

import { useEffect, useState } from "react";
import { getUser, API_URL } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";

export default function BookingsPage() {
  const user = getUser();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(`${API_URL}/bookings?email=${user.email}`);
      const data = await res.json();
      setBookings(data);
    }
    load();
  }, [user]);

  return (
    <ProtectedRoute>
      <div>
        <h1>Bookings</h1>
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              <Link href={`/bookings/booking_details?id=${b.id}`}>
                {b.id} — {b.address} — {b.status}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
