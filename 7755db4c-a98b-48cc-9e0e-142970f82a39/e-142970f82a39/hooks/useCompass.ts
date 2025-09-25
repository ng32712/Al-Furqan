
import { useState, useEffect } from 'react';
import { DeviceMotion } from 'expo-sensors';

export const useCompass = () => {
  const [heading, setHeading] = useState<number>(0);
  const [isAvailable, setIsAvailable] = useState<boolean>(false);

  useEffect(() => {
    let subscription: any;

    const startCompass = async () => {
      const available = await DeviceMotion.isAvailableAsync();
      setIsAvailable(available);

      if (available) {
        DeviceMotion.setUpdateInterval(100);
        subscription = DeviceMotion.addListener((data) => {
          if (data.rotation) {
            // Convert rotation to compass heading
            const heading = Math.atan2(data.rotation.gamma || 0, data.rotation.beta || 0) * (180 / Math.PI);
            setHeading((heading + 360) % 360);
          }
        });
      }
    };

    startCompass();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  return { heading, isAvailable };
};
