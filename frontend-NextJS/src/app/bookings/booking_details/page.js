"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, API_URL } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function BookingDetailsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const user = getUser();

  const [booking, setBooking] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    async function load() {
      const b = await fetch(`${API_URL}/bookings/${id}`).then((r) => r.json());
      const a = await fetch(`${API_URL}/bookings/${id}/attachments`).then((r) =>
        r.json()
      );
      const m = await fetch(`${API_URL}/bookings/${id}/messages`).then((r) =>
        r.json()
      );

      setBooking(b);
      setAttachments(a.attachments || []);
      setMessages(m);
    }
    load();
  }, [id]);

  async function sendMessage(e) {
    e.preventDefault();
    if (!newMsg) return;

    const res = await fetch(`${API_URL}/bookings/${id}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from: user.email, text: newMsg }),
    });

    const msg = await res.json();
    setMessages((prev) => [...prev, msg]);
    setNewMsg("");
  }

  if (!booking) return <div>Loading...</div>;

  return (
    <ProtectedRoute>
      <h1>Booking {booking.id}</h1>
      <p><strong>Address:</strong> {booking.address}</p>
      <p><strong>Status:</strong> {booking.status}</p>

      <hr />

      <h2>Attachments</h2>
      {attachments.length === 0 ? (
        <p>No attachments</p>
      ) : (
        <ul>
          {attachments.map((a, i) => (
            <li key={i}>
              <a href={`/${a}`} target="_blank" rel="noreferrer">
                {a}
              </a>
            </li>
          ))}
        </ul>
      )}

      <hr />

      <h2>Messages</h2>

      <div style={{ marginBottom: 20 }}>
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: "#666" }}>
              {m.from} — {new Date(m.createdAt).toLocaleString()}
            </div>
            <div>{m.text}</div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage}>
        <input
          style={{ width: "60%" }}
          placeholder="Write a message..."
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: 8 }}>
          Send
        </button>
      </form>
    </ProtectedRoute>
  );
}
