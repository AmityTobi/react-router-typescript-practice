import { useRouteLoaderData } from "react-router-dom";
import { type Event } from "../types/event";

export interface EventDetailLoaderData {
  event: Event;
  events: Promise<Event[]>;
}

export function useEvent(): EventDetailLoaderData {
  const data = useRouteLoaderData<EventDetailLoaderData>("event-detail");

  if (!data) {
    throw new Error("Could not load event");
  }

  return data;
}
