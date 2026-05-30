import { useCallback, useState } from 'react';

export const useGeolocation = (onSuccess, onError) => {
  const [locating, setLocating] = useState(false);

  const locate = useCallback(() => {
    if (!navigator.geolocation) {
      onError?.('Geolocation not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onSuccess?.(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setLocating(false);
        onError?.('Location access denied. Please search manually.');
      }
    );
  }, [onSuccess, onError]);

  return { locate, locating };
};
