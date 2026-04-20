/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export function useLocation() {
  const [location, setLocation] = useState<string | null>(null);
  const [weather, setWeather] = useState<string>('Unknown');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch Environmental Context (Weather)
    const fetchEnvironment = async () => {
      try {
        const response = await fetch('https://wttr.in/?format=%C+%t');
        if (response.ok) {
          const data = await response.text();
          setWeather(data.trim());
        }
      } catch (err) {
        console.error("Environment check failed:", err);
      }
    };
    fetchEnvironment();

    // Initializing location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (err) => {
          console.warn("Location access denied or unavailable:", err);
          setError("Location access denied");
        }
      );
    } else {
      setError("Geolocation not supported");
    }
  }, []);

  return { location, weather, error };
}
