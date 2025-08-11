import { Navigate } from 'react-router-dom';
import React, { ReactElement } from 'react';

interface ProtectedRouteProps {
  children: ReactElement; // ensures only a valid JSX element is passed
}

export default function ProtectedRoute({ children }: ProtectedRouteProps): ReactElement {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/signin" replace />;
}