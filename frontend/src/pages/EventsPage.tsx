import { Await, useLoaderData } from "react-router-dom";

import { type Event } from "../types/event";
import EventsList from "../components/EventsList";
import { Suspense } from "react";

interface EventResponse {
  events: Event[];
}

type LoaderData = {
  events: Promise<Event[]>;
};

function EventsPage() {
  const { events } = useLoaderData<LoaderData>();

  return (
    <Suspense fallback={<p style={{ textAlign: "center" }}>Loading</p>}>
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}

export default EventsPage;

async function loadEvents(): Promise<Event[]> {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    throw new Response("Could not fetch events", { status: 500 });
  } else {
    const resData: EventResponse = await response.json();
    return resData.events;
  }
}

export async function loader() {
  return {
    events: loadEvents(),
  };
}
