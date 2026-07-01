import { useRouteError, isRouteErrorResponse } from "react-router-dom";

import PageContent from "../components/PageContent";
import MainNavigation from "../components/MainNavigation";

function ErrorPage() {
  const error = useRouteError();

  let title = "An error occurred!";
  let message = "Something went wrong";

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 500:
        message =
          typeof error.data === "string" ? error.data : "internal server error";
        break;

      case 404:
        title = "Not Found";
        message = "Could not find resource or page";
        break;

      case 400:
        message =
          typeof error.data === "string" ? error.data : "No event found";
        break;
    }
  }

  return (
    <>
      <MainNavigation />
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
}

export default ErrorPage;
