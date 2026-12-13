import React from "react";
import { Navigate } from "react-router-dom";
import { getTokenPayload } from "../utils/auth";

export default function ProtectedRoute({
  children,
  requireAdmin = false,
  loginEnabled = true,
}) {
  const token = localStorage.getItem("token");
  if (!loginEnabled) {
    return <Navigate to="/" replace />;
  }
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin) {
    const payload = getTokenPayload(token);
    if (!payload || payload.role !== "admin") {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}
