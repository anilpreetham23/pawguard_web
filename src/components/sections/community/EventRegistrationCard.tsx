"use client";

import { useState } from "react";
import {
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Ticket,
  User,
  Users,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { eventDateRange, formatTime, seatsRemainingLabel } from "@/lib/community";
import type { CommunityEvent } from "@/types";

interface EventRegistrationCardProps {
  event: CommunityEvent;
}

export default function EventRegistrationCard({
  event,
}: EventRegistrationCardProps) {
  const [registered, setRegistered] = useState(false);
  const [name, setName] = useState("");

  const fullyBooked = event.status === "past" || event.availableSeats <= 0;
  const seatsLabel = seatsRemainingLabel(event);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length === 0) return;
    setRegistered(true);
  };

  return (
    <div id="register" className="scroll-mt-24 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Event Details
        </h2>
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
            fullyBooked
              ? "bg-muted text-muted-foreground"
              : "bg-violet-100 text-violet-700"
          )}
        >
          {seatsLabel}
        </span>
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <CalendarDays className="size-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs text-muted-foreground">Date</dt>
            <dd className="font-medium">{eventDateRange(event)}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Clock className="size-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs text-muted-foreground">Time</dt>
            <dd className="font-medium">{formatTime(event.time)}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs text-muted-foreground">Location</dt>
            <dd className="font-medium">{event.location}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <User className="size-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs text-muted-foreground">Organizer</dt>
            <dd className="font-medium">{event.organizer.name}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Users className="size-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs text-muted-foreground">Capacity</dt>
            <dd className="font-medium">
              {event.totalSeats - event.availableSeats}/{event.totalSeats} reserved
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 border-t pt-6">
        {registered ? (
          <div
            className="flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4"
            role="status"
          >
            <Check className="mt-0.5 size-5 shrink-0 text-violet-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-violet-800">
                You&apos;re on the list, {name.trim()}!
              </p>
              <p className="mt-1 text-xs text-violet-700">
                Registration details will be sent to your email once the
                registration portal goes live.
              </p>
            </div>
          </div>
        ) : fullyBooked ? (
          <div className="rounded-xl bg-muted/50 p-4 text-center">
            <p className="text-sm font-semibold">
              {event.status === "past"
                ? "This event has ended."
                : "This event is fully booked."}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Join the waiting list to be notified of future events.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRegister} noValidate>
            <label htmlFor="register-name" className="mb-2 block text-sm font-medium">
              Your name
            </label>
            <input
              id="register-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
            />
            <button
              type="submit"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "mt-3 h-12 w-full bg-violet-600 text-white hover:bg-violet-500"
              )}
            >
              <Ticket className="size-4" aria-hidden="true" />
              Reserve My Spot
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {event.isFree ? "Free entry" : "Ticketed"} · Registration is
              complimentary for members.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
