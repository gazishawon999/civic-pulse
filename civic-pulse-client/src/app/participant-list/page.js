"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaUsers, FaCalendarDays, FaLocationDot, FaArrowRight } from "react-icons/fa6";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import PrivateRoute from "@/components/PrivateRoute";
import PageHeader from "@/components/PageHeader";
import { TableSkeleton } from "@/components/Skeletons";

function ParticipantEventList() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/events/mine", { auth: true })
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch((e) => setError(e.message || "Failed to load your events."));
  }, []);

  const totalParticipants = useMemo(
    () => (events || []).reduce((sum, e) => sum + (Number(e.participants) || 0), 0),
    [events]
  );

  if (error) {
    return (
      <div role="alert" className="alert alert-error alert-soft">
        <span>{error}</span>
      </div>
    );
  }

  if (!events) return <TableSkeleton />;

  if (events.length === 0) {
    return (
      <div className="card-soft p-12 text-center">
        <p className="text-lg font-semibold">You have not created any events yet</p>
        <p className="mt-1 text-base-content/70">
          Create an event first, then you can view its participant list here.
        </p>
        <Link href="/create-event" className="btn-main mt-5">
          Create an Event
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="stats stats-vertical sm:stats-horizontal bg-base-100 border border-base-300 shadow-sm w-full">
        <div className="stat">
          <div className="stat-title">Your Events</div>
          <div className="stat-value text-primary text-3xl">{events.length}</div>
          <div className="stat-desc">Events you organize</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Participants</div>
          <div className="stat-value text-secondary text-3xl">{totalParticipants}</div>
          <div className="stat-desc">Across all your events</div>
        </div>
      </div>

      <div className="grid gap-4">
        {events.map((event) => (
          <div key={event._id} className="card-soft p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold tracking-tight">{event.title}</h2>
                  <span className="badge badge-primary badge-soft">{event.eventType}</span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-base-content/75">
                  <p className="inline-flex items-center gap-2">
                    <FaCalendarDays className="text-primary" />
                    <span>{formatDate(event.eventDate)}</span>
                  </p>
                  {event.location ? (
                    <p className="inline-flex items-center gap-2">
                      <FaLocationDot className="text-primary" />
                      <span className="truncate">{event.location}</span>
                    </p>
                  ) : null}
                  <p className="inline-flex items-center gap-2">
                    <FaUsers className="text-primary" />
                    <span>{event.participants || 0} participant{(event.participants || 0) === 1 ? "" : "s"}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link href={`/participant-list/${event._id}`} className="btn btn-primary rounded-full">
                  View Participants <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ParticipantListPage() {
  return (
    <PrivateRoute>
      <PageHeader
        title="Participant List"
        subtitle="Select one of your events to see who has joined. Each event keeps its own participant list."
      />
      <section className="section-y">
        <div className="container-x">
          <ParticipantEventList />
        </div>
      </section>
    </PrivateRoute>
  );
}
