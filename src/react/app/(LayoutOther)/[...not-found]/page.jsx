import React from 'react';
import { useNavigate } from 'react-router-dom'; // Assuming you're using React Router for navigation

export default function NotFoundDummy() {
  const navigate = useNavigate();

  // Custom logic to redirect or show a 404 page
  React.useEffect(() => {
    // You can either redirect or render a 404 page
    navigate('/404'); // Navigate to a 404 page route (assuming you have a 404 page component)
  }, [navigate]);

  return null; // Since you're redirecting, no need to render anything here
}
