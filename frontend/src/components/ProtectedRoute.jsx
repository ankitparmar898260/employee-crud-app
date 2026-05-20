import {
  Navigate
} from "react-router-dom";

function ProtectedRoute({
  children
}) {

  const token =
    localStorage.getItem("token");

  // IF TOKEN EXISTS

  if (token) {

    return children;
  }

  // OTHERWISE REDIRECT

  return <Navigate to="/" />;
}

export default ProtectedRoute;