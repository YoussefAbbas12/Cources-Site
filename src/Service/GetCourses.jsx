import { useEffect, useState } from "react";

export const useGetCourses = (api) => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(api);
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, [api]);

  return { courses, isLoading, error };
};
