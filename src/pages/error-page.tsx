import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  let errorMessage = "";
  let statusCode = 500;

  if (isRouteErrorResponse(error)) {
    statusCode = error.status;
    errorMessage =
      error.statusText ||
      error.data?.message ||
      "An unknown error has occurred.";
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-custom-screen flex flex-col items-center justify-center p-8 m-auto">
      <h1 className="text-4xl font-bold mb-4">{statusCode}</h1>
      <p className="text-xl mb-6">
        {statusCode === 404
          ? "Page not found"
          : `An error occurred: ${errorMessage}`}
      </p>
      <Link to="/" className="text-blue-600 hover:underline">
        Go to main page
      </Link>
    </div>
  );
}
