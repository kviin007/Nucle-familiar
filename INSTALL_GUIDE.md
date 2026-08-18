# 📱 NÚCLEO FAMILIAR - Guía de Instalación como App Móvil

## ✅ MEJORAS IMPLEMENTADAS

### 1. Widgets Screen Integrado
- ✅ Nuevo botón "Widgets" en la navegación móvil
- ✅ 6 temas personalizables (Azul Profundo, Verde Oliva, Dark OLED, Neón Violeta, Atardecer Cálido, Blanco Minimal)
- ✅ 4 formatos de widget (Pequeño 2x2, Mediano 4x2, Expandido 4x4, Pantalla de Bloqueo)
- ✅ Configuración guardada en localStorage
- ✅ Notificaciones push para actualizaciones en tiempo real

### 2. PWA Mejorado
- ✅ Manifest.json actualizado con shortcuts y categorías
- ✅ Service Worker v2 con background sync y periodic sync
- ✅ Push notifications configuradas
- ✅ Badging API para mostrar contador de tareas pendientes

### 3. Capacitor Native App
- ✅ Proyecto Android nativo creado
- ✅ APK listo para compilar
- ✅ Iconos y splash screen configurados

---

## 🚀 MÉTODO 1: INSTALAR COMO PWA (RECOMENDADO - 2 MINUTOS)

### En tu celular Android/Samsung:

1. **Abre Chrome** y navega a la URL de tu app
   - Ejemplo: `https://tu-app.com` o `http://localhost:5173` (en desarrollo)

2. **Instala la PWA**:
   - Toca el menú (⋮) → "Instalar aplicación" o "Agregar a pantalla principal"
   - Confirma la instalación

3. **Accede a los Widgets**:
   - Mantén presionado el icono de la app en tu pantalla de inicio
   - Selecciona "Widgets"
   - Arrastra el widget deseado a tu pantalla

4. **Configura los Widgets**:
   - Abre la app → Toca "Widgets" en el menú inferior
   - Personaliza tamaño, tema y opciones
   - Activa notificaciones para actualizaciones en vivo

---

## 🚀 MÉTODO 2: COMPILAR APK NATIVO (PARA DESARROLLADORES)

### Requisitos previos:
- Android Studio instalado
- JDK 17+
- Variable de entorno ANDROID_HOME configurada

### Pasos:

```bash
# 1. Construir la app web
npm run build

# 2. Sincronizar con Capacitor
npx cap sync android

# 3. Abrir en Android Studio
npx cap open android

# 4. En Android Studio:
#    - Build → Build Bundle(s) / APK(s) → Build APK(s)
#    - El APK estará en: android/app/build/outputs/apk/debug/app-debug.apk
```

### Para release firmado (Play Store):
```bash
# Configurar keystore en android/app/build.gradle
# Build → Generate Signed Bundle / APK
```

---

## 🚀 MÉTODO 3: BUBBLEWRAP TWA (APK LIGERO)

```bash
# Instalar BubbleWrap
npm install -g @bubblewrap/cli

# Inicializar (necesitas URL pública con manifest.json)
bubblewrap init --manifest https://tu-url.com/manifest.json

# Build del APK
bubblewrap build

# El APK firmado estará en ./app-release-signed.apk
```

---

## 📊 CARACTERÍSTICAS DE LOS WIDGETS

### Widget Pequeño (2x2)
- Resumen rápido del día
- Icono de próxima tarea
- Ideal para pantallas pequeñas

### Widget Mediano (4x2) ⭐ RECOMENDADO
- Lista compacta de tareas
- Barra de progreso diario
- Balance perfecto información/espacio

### Widget Expandido (4x4)
- Vista completa de tareas
- Controles de aplazamiento
- Máxima interactividad

### Widget Pantalla de Bloqueo
- Diseño monocromo minimalista
- Solo información esencial
- Ahorro de batería OLED

---

## 🔔 BADGING API

La app muestra automáticamente:
- 🔴 Número rojo con tareas pendientes en el icono
- Actualización en tiempo real al completar tareas
- Soportado en: Chrome Android, Samsung One UI, Microsoft Launcher

---

## 🎨 TEMAS DISPONIBLES

1. **Azul Profundo** - Elegante y profesional
2. **Verde Oliva** - Natural y relajante
3. **Dark OLED** - Ahorro máximo de batería
4. **Neón Violeta** - Moderno y vibrante
5. **Atardecer Cálido** - Acogedor y positivo
6. **Blanco Minimal** - Limpio y claro

---

## 📁 ESTRUCTURA DEL PROYECTO

```
/workspace
├── src/
│   ├── components/
│   │   └── WidgetsScreen.tsx    ← Widgets configurables
│   ├── hooks/
│   │   ├── useBadging.ts        ← Badge API
│   │   └── useWidgetSettings.ts ← Persistencia settings
│   └── App.tsx                  ← Navegación integrada
├── public/
│   ├── manifest.json            ← Configuración PWA
│   └── sw.js                    ← Service Worker v2
├── android/                     ← App nativa Android
├── capacitor.config.json        ← Config Capacitor
├── TWA_README.md                ← Guía BubbleWrap
└── INSTALL_GUIDE.md             ← Este archivo
```

---

## ⚠️ NOTAS IMPORTANTES

### Sobre Samsung Notes Widgets:
Los widgets de Samsung Notes son exclusivos de esa aplicación. Sin embargo, nuestra app ofrece:
- ✅ Widgets nativos de Android vía PWA/Capacitor
- ✅ Notificaciones push similares a Samsung Notes
- ✅ Live activities con progreso en tiempo real
- ✅ Badging en el icono (como Samsung Notes)

### Compatibilidad:
- **Android 8.0+**: Todos los features disponibles
- **Samsung One UI**: Widgets + Badging + Notificaciones
- **iOS 16+**: PWA limitada (sin widgets nativos aún)

---

## 🆘 SOPORTE

Si tienes problemas:
1. Verifica que HTTPS esté habilitado (requerido para PWA)
2. Limpia caché del navegador
3. Reinstala la PWA
4. Para APK: verifica Android SDK version

---

## ✨ PRÓXIMAS MEJORAS

- [ ] Widgets interactivos directos (sin abrir app)
- [ ] Live Activities en iOS
- [ ] Wear OS integration
- [ ] Home screen shortcuts dinámicos

---

**¡Disfruta tu app Núcleo Familiar en tu celular! 📱✨**
