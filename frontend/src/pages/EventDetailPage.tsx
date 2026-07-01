import {
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
  redirect,
  Await,
} from "react-router-dom";

import { useEvent } from "../hooks/useEvent";
import EventItem from "../components/EventItem";
import EventsList from "../components/EventsList";
import { type Event } from "../types/event";
import { type EventDetailLoaderData } from "../hooks/useEvent";
import { Suspense } from "react";

interface EventResponse {
  event: Event;
}

interface EventsResponse {
  events: Event[];
}

function EventDetailPage() {
  const { event, events } = useEvent();

  return (
    <>
      <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
        <Await resolve={event}>
          {(loadedEvent) => <EventItem event={loadedEvent} />}
        </Await>
      </Suspense>

      <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
        <Await resolve={events}>
          {(loadedEvents) => <EventsList events={loadedEvents} />}
        </Await>
      </Suspense>
    </>
  );
}

export default EventDetailPage;

async function loadEvents(): Promise<Event[]> {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    throw new Response("Could not fetch events", { status: 500 });
  } else {
    const resData: EventsResponse = await response.json();
    return resData.events;
  }
}

async function loadEvent(id: string): Promise<Event> {
  if (!id) {
    throw new Response("Event ID not found.", {
      status: 400,
    });
  }

  const response = await fetch("http://localhost:8080/events/" + id);

  if (!response.ok) {
    throw new Response("Could not fetch data for selected event", {
      status: 500,
    });
  } else {
    const resData: EventResponse = await response.json();

    return resData.event;
  }
}

export async function loader({
  params,
}: LoaderFunctionArgs): Promise<EventDetailLoaderData> {
  const id = params.eventDetailId;

  if (!id) {
    throw new Response("Event ID not found.", {
      status: 400,
    });
  }

  return {
    event: await loadEvent(id),
    events: loadEvents(),
  };
}

export async function action({ request, params }: ActionFunctionArgs) {
  const eventId = params.eventDetailId;

  if (!eventId) {
    throw new Response("Event ID not found.", {
      status: 400,
    });
  }

  const response = await fetch("http://localhost:8080/events/" + eventId, {
    method: request.method,
  });

  if (!response.ok) {
    throw new Response("Could not delete selected event", {
      status: 500,
    });
  } else {
    return redirect("/events");
  }
}
