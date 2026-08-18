# 📱 Guía de Instalación como App Móvil

## Opción 1: Instalar como PWA (Recomendado - Más Fácil)

### En Android (Chrome):
1. Abre la aplicación en Chrome
2. Toca el menú (⋮) → "Instalar aplicación" o "Agregar a pantalla principal"
3. La app se instalará con icono en tu pantalla de inicio
4. **Los widgets estarán disponibles** manteniendo presionado el icono → Widgets

### En Samsung Galaxy:
1. Abre Chrome y navega a la app
2. Menú → "Agregar a pantalla principal"
3. Los widgets aparecerán automáticamente en la galería de widgets de One UI

### En iOS (Safari):
1. Abre Safari y navega a la app
2. Toca Compartir → "Agregar al inicio"
3. Nota: iOS no soporta widgets PWA nativamente aún

## Opción 2: BubbleWrap (TWA - Trusted Web Activity)

Para crear un APK Android profesional:

```bash
# Instalar BubbleWrap CLI
npm install -g @bubblewrap/cli

# Inicializar proyecto TWA
bubblewrap init --manifest https://tu-url.com/manifest.json

# Build del APK
bubblewrap build

# El APK estará en ./app-release-signed.apk
```

## Opción 3: Capacitor (App Híbrida)

```bash
# Instalar Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios

# Inicializar
npx cap init

# Agregar plataformas
npx cap add android
npx cap add ios

# Sincronizar código web
npx cap sync

# Abrir en Android Studio
npx cap open android
```

## Widgets Disponibles

Una vez instalada la app, tendrás acceso a:

- **Widget Pequeño (2x2)**: Resumen rápido con próxima tarea
- **Widget Mediano (4x2)**: Lista compacta + progreso diario
- **Widget Expandido (4x4)**: Vista completa con controles
- **Widget Pantalla de Bloqueo**: Minimalista monocromo

## Configuración de Widgets

1. Abre la app → Navega a "Widgets" en el menú inferior
2. Personaliza tamaño, tema y opciones
3. Activa notificaciones para actualizaciones en tiempo real
4. Los cambios se reflejarán inmediatamente en tu pantalla de inicio

## Badging API

La app usa Badging API para mostrar:
- 🔴 Número de tareas pendientes en el icono
- Actualización automática al completar tareas
- Soportado en Android Chrome y algunos launchers
