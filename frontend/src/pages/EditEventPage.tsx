import EventForm from "../components/EventForm";
import { useEvent } from "../hooks/useEvent";

function EditEventPage() {
  const { event } = useEvent();

  return <EventForm method="PATCH" event={event} />;
}

export default EditEventPage;
