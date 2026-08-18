import { useEffect, useState } from 'react';

/**
 * Hook para manejar el Badge API del navegador
 * Muestra contador de tareas pendientes en el icono de la app (Android/Chrome)
 */
export function useBadging(pendingCount: number = 0) {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Verificar si el navegador soporta Badging API
    if ('setAppBadge' in navigator && 'clearAppBadge' in navigator) {
      setIsSupported(true);
    }
  }, []);

  useEffect(() => {
    if (!isSupported) return;

    if (pendingCount > 0) {
      // Mostrar badge con número de tareas pendientes
      navigator.setAppBadge?.(pendingCount);
    } else {
      // Limpiar badge cuando no hay tareas pendientes
      navigator.clearAppBadge?.();
    }

    // Cleanup al desmontar
    return () => {
      navigator.clearAppBadge?.();
    };
  }, [pendingCount, isSupported]);

  return { isSupported, pendingCount };
}
