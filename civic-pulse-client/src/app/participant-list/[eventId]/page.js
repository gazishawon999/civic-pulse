"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeft, FaMagnifyingGlass, FaUsers, FaCalendarDays, FaLocationDot } from "react-icons/fa6";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import PrivateRoute from "@/components/PrivateRoute";
import PageHeader from "@/components/PageHeader";
import Avatar from "@/components/Avatar";
import { TableSkeleton } from "@/components/Skeletons";

const PAGE_SIZE = 10;

function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function ParticipantsView() {
  const { eventId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState(null);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setErrorStatus(null);

    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));
    if (search) params.set("search", search);

    api(`/events/${eventId}/participants?${params.toString()}`, { auth: true })
      .then((res) => {
        if (cancelled) return;
        setData(res);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e.message || "Failed to load participants.");
        setErrorStatus(e.status || null);
        setData(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [eventId, page, search]);

  const event = data?.event;
  const participants = data?.participants || [];
  const pagination = data?.pagination || { total: 0, page: 1, limit: PAGE_SIZE, totalPages: 1 };

  const summary = useMemo(() => {
    if (!data) return null;
    const start = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
    const end = Math.min(pagination.page * pagination.limit, pagination.total);
    return { start, end, total: pagination.total };
  }, [data, pagination]);

  if (error) {
    const is403 = errorStatus === 403;
    const is401 = errorStatus === 401;
    return (
      <div className="space-y-4">
        <div role="alert" className={`alert ${is403 || is401 ? "alert-warning" : "alert-error"} alert-soft`}>
          <span>
            {is403
              ? "You do not have access to this event's participant list."
              : is401
                ? "Your session is missing or expired. Please log in again."
                : error}
          </span>
        </div>
        <div className="flex gap-2">
          <Link href="/participant-list" className="btn btn-outline rounded-full">
            <FaArrowLeft /> Back to Participant List
          </Link>
          <Link href="/events" className="btn btn-ghost rounded-full">
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  if (loading && !data) return <TableSkeleton />;

  return (
    <div className="space-y-5">
      {event && (
        <div className="card-soft p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary">Event participants</p>
              <h2 className="text-2xl font-bold tracking-tight">{event.title}</h2>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-base-content/75">
                <p className="inline-flex items-center gap-2">
                  <FaCalendarDays className="text-primary" />
                  <span>{formatDate(event.eventDate)}</span>
                </p>
                {event.location ? (
                  <p className="inline-flex items-center gap-2">
                    <FaLocationDot className="text-primary" />
                    <span>{event.location}</span>
                  </p>
                ) : null}
                <p className="inline-flex items-center gap-2">
                  <FaUsers className="text-primary" />
                  <span>{pagination.total} participant{pagination.total === 1 ? "" : "s"}</span>
                </p>
              </div>
            </div>
            <Link href="/participant-list" className="btn btn-outline rounded-full">
              <FaArrowLeft /> Back to events
            </Link>
          </div>
        </div>
      )}

      <div className="card-soft p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="input input-bordered flex items-center gap-2 w-full sm:max-w-md">
            <FaMagnifyingGlass className="text-base-content/50" />
            <input
              type="text"
              className="grow"
              placeholder="Search by participant name or email"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label="Search participants by name or email"
            />
          </label>
          <div className="text-sm text-base-content/70">
            {summary ? (
              <span>
                Showing <span className="font-semibold text-base-content">{summary.start}-{summary.end}</span> of{" "}
                <span className="font-semibold text-base-content">{summary.total}</span>
              </span>
            ) : (
              <span>&nbsp;</span>
            )}
          </div>
        </div>
      </div>

      <div className="card-soft overflow-x-auto">
        {loading ? (
          <div className="p-4">
            <TableSkeleton />
          </div>
        ) : participants.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-lg font-semibold">
              {search ? "No participants match your search" : "No participants yet"}
            </p>
            <p className="mt-1 text-base-content/70">
              {search
                ? "Try a different name or email address."
                : "When users join this event, they will appear here with their name and email."}
            </p>
            {search ? (
              <button className="btn btn-outline rounded-full mt-5" onClick={() => setSearchInput("")}>
                Clear search
              </button>
            ) : null}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Participant</th>
                <th>Email</th>
                <th>Join date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p) => (
                <tr key={p._id} className="hover:bg-base-200/60">
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar user={{ name: p.name, image: p.image }} />
                      <div>
                        <p className="font-semibold">{p.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm">{p.email || "—"}</td>
                  <td className="text-sm whitespace-nowrap">{formatDateTime(p.joinedAt)}</td>
                  <td>
                    <span className="badge badge-success badge-soft capitalize">{p.status || "joined"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-base-content/70">
            Page <span className="font-semibold text-base-content">{pagination.page}</span> of{" "}
            <span className="font-semibold text-base-content">{pagination.totalPages}</span>
          </p>
          <div className="join">
            <button
              className="btn btn-sm join-item"
              disabled={!pagination.hasPrevPage || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              className="btn btn-sm join-item"
              disabled={!pagination.hasNextPage || loading}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ParticipantListEventPage() {
  return (
    <PrivateRoute>
      <PageHeader
        title="Participant List"
        subtitle="View the people who joined this event. Only the event organizer can access this list."
      />
      <section className="section-y">
        <div className="container-x">
          <ParticipantsView />
        </div>
      </section>
    </PrivateRoute>
  );
}
