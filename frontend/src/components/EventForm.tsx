import {
  Form,
  useActionData,
  useNavigate,
  useNavigation,
  type LoaderFunctionArgs,
  redirect,
} from "react-router-dom";
import { type Event } from "../types/event";

import classes from "./EventForm.module.css";

interface EventFormProps {
  event?: Event;
  method: "POST" | "PATCH" | "DELETE";
}

interface ValidationErrors {
  title?: string;
  image?: string;
  date?: string;
  description?: string;
}

interface ActionData {
  message: string;
  errors: ValidationErrors;
}

function EventForm({ method, event }: EventFormProps) {
  const navigate = useNavigate();
  function cancelHandler() {
    navigate("..");
  }

  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  const data = useActionData<ActionData>();

  return (
    <Form method={method} className={classes.form}>
      {data && data.errors && (
        <ul>
          {Object.values(data.errors).map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}
      <p>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          required
          defaultValue={event?.title ?? ""}
        />
      </p>
      <p>
        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="url"
          name="image"
          required
          defaultValue={event?.image ?? ""}
        />
      </p>
      <p>
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          name="date"
          required
          defaultValue={event?.date ?? ""}
        />
      </p>
      <p>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          defaultValue={event?.description ?? ""}
        />
      </p>
      <div className={classes.actions}>
        <button type="button" onClick={cancelHandler} disabled={isSubmitting}>
          Cancel
        </button>
        <button disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Save"}
        </button>
      </div>
    </Form>
  );
}

export default EventForm;

export async function action({ request, params }: LoaderFunctionArgs) {
  const method = request.method;
  const data = await request.formData();

  const eventData = {
    title: data.get("title") as string,
    image: data.get("image") as string,
    date: data.get("date") as string,
    description: data.get("description") as string,
  };

  let url = "http://localhost:8080/events";
  if (method === "PATCH") {
    const id = params.eventDetailId;

    if (!id) {
      throw new Error("Cannot find event ID");
    }

    url = "http://localhost:8080/events/" + id;
  }
  const response = await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });

  if (response.status === 422) {
    return response;
  }
  if (!response.ok) {
    throw new Response("Could not save event", { status: 500 });
  }

  return redirect("/events");
}
