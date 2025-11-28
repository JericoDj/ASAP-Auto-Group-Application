"use client";

import { useEffect, useState } from "react";
import { getUser, API_URL } from "@/lib/api";
import ProtectedRoute from "@/components/protectedroute";
import Link from "next/link";

export default function Dashboard() {
  const user = getUser();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(`${API_URL}/bookings?email=${user.email}`);
      const data = await res.json();
      setBookings(data);
    }
    if (user) load();
  }, [user]);

  return (
    <ProtectedRoute>
      <div>
        <h1>Dashboard</h1>
        <p>Welcome, {user?.name}</p>

        <h2>Your Bookings</h2>
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              <Link href={`/bookings/booking_details?id=${b.id}`}>
                {b.id} — {b.address}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
