import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-5">

      <div className="text-center max-w-lg">

        <h1 className="text-9xl font-black text-primary">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        <p className="text-base-content/60 mt-4 mb-8 leading-7">
          The page you're looking for doesn't exist,
          may have been moved, or the URL is incorrect.
          Don't worry, let's get you back on track!
        </p>

        <Link to="/" className="btn btn-primary btn-wide">
          Back To Home
        </Link>

      </div>

    </div>
  );
}