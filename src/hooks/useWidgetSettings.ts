import { useState, useEffect } from 'react';

export interface WidgetSettings {
  format: 'pequeno' | 'mediano' | 'expandido' | 'bloqueo';
  themeId: string;
  showProgressPercent: boolean;
  showNextActivityCount: boolean;
  glassTransparency: boolean;
  notificationsAllowed: boolean;
}

const DEFAULT_SETTINGS: WidgetSettings = {
  format: 'mediano',
  themeId: 'azul_profundo',
  showProgressPercent: true,
  showNextActivityCount: true,
  glassTransparency: true,
  notificationsAllowed: false
};

/**
 * Hook para persistir configuración de widgets en localStorage
 */
export function useWidgetSettings() {
  const [settings, setSettings] = useState<WidgetSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar settings guardados
  useEffect(() => {
    try {
      const saved = localStorage.getItem('widget_settings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Error loading widget settings:', e);
    }
    setIsLoaded(true);
  }, []);

  // Guardar settings cuando cambian
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('widget_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Error saving widget settings:', e);
    }
  }, [settings, isLoaded]);

  const updateSetting = <K extends keyof WidgetSettings>(key: K, value: WidgetSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return {
    settings,
    updateSetting,
    isLoaded
  };
}
