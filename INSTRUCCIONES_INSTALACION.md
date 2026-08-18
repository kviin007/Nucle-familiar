# 📱 NÚCLEO FAMILIAR - App Móvil

## ✅ APK Generado Exitosamente

Tu aplicación está lista para instalar en tu celular Samsung.

---

## 📥 Opción 1: Descargar e Instalar APK (Recomendado)

### Paso 1: Descarga el APK
- **Enlace directo:** http://localhost:8080/NucleoFamiliar.apk
- Tamaño: 6.2 MB
- Versión: 1.0

### Paso 2: Instala en tu celular
1. Abre el enlace desde Chrome en tu celular
2. Descarga el archivo APK
3. Si aparece advertencia de seguridad:
   - Ve a **Ajustes → Seguridad**
   - Activa **"Orígenes desconocidos"** o **"Instalar apps desconocidas"**
4. Abre el archivo descargado y toca **"Instalar"**

---

## 🌐 Opción 2: PWA (Actualización Automática)

### Paso 1: Despliega la web
Sube la carpeta `dist` a:
- **Netlify:** Arrastra la carpeta dist a netlify.com/drop
- **Vercel:** `npm i -g vercel && vercel`
- **GitHub Pages:** Sube el contenido de dist a una rama gh-pages

### Paso 2: Instala como app
1. Abre el enlace en Chrome (Android)
2. Toca los **3 puntos** (menú)
3. Selecciona **"Instalar aplicación"** o **"Agregar a pantalla principal"**
4. La app aparecerá en tu launcher como cualquier app nativa

**Ventaja PWA:** Las actualizaciones se aplican automáticamente al recargar.

---

## 🔄 Cómo Actualizar la App

### Para PWA (Recomendado):
```bash
# 1. Haz tus cambios en el código
# 2. Compila
npm run build

# 3. Vuelve a subir la carpeta dist a tu hosting
# ¡Listo! Los usuarios recibirán la actualización automáticamente
```

### Para APK:
```bash
# 1. Haz tus cambios
# 2. Compila y sincroniza
npm run build
npx cap sync android

# 3. Genera nuevo APK
cd android
./gradlew assembleDebug

# 4. El nuevo APK estará en:
# android/app/build/outputs/apk/debug/app-debug.apk

# 5. Distribuye el nuevo APK a los usuarios
```

---

## 🎨 Personalización

### Cambiar nombre e ícono:
1. Edita `public/manifest.json`:
   - `name`: Nombre completo de la app
   - `short_name`: Nombre corto
   - Cambia los archivos `public/icon-192.png` y `public/icon-512.png`

2. Para Android nativo, edita:
   - `android/app/src/main/res/values/strings.xml` (nombre)
   - Reemplaza los íconos en `android/app/src/main/res/mipmap-*/`

### Cambiar colores del tema:
- Edita `src/index.css` con tus colores personalizados
- Los 6 temas están en `src/components/WidgetsScreen.tsx`

---

## 📊 Características Incluidas

✅ **Widgets personalizables** - 6 temas, 4 formatos
✅ **Notificaciones push** - Recordatorios de tareas
✅ **Modo offline** - Funciona sin internet
✅ **Badging API** - Contador de tareas pendientes
✅ **Temas claro/oscuro** - Adaptable
✅ **Gamificación** - Sistema de niveles y logros
✅ **Sincronización Firebase** - Tiempo real
✅ **Modo foco** - Sin distracciones

---

## 🛠️ Comandos Útiles

```bash
# Ver la app en navegador
npm run dev

# Compilar para producción
npm run build

# Sincronizar con Android
npx cap sync android

# Abrir Android Studio
npx cap open android

# Generar APK debug
cd android && ./gradlew assembleDebug

# Generar APK release (para Play Store)
cd android && ./gradlew assembleRelease
```

---

## 📍 Archivos Importantes

- **APK generado:** `/workspace/NucleoFamiliar.apk`
- **Código fuente:** `/workspace/src/`
- **Build web:** `/workspace/dist/`
- **Proyecto Android:** `/workspace/android/`
- **Manifest PWA:** `/workspace/public/manifest.json`

---

## 🔗 Enlaces de Descarga

**APK Directo:** http://localhost:8080/NucleoFamiliar.apk

**Web App (después de desplegar):** [Tu URL de Netlify/Vercel]

---

## ⚠️ Notas Importantes

1. **APK Debug:** Este APK es para testing. Para producción, genera un release firmado.
2. **Permisos:** La app solicita permisos de notificación al instalarse.
3. **Firebase:** Configura tus credenciales en `.env` para autenticación y base de datos.
4. **Widgets Android:** Para widgets nativos de pantalla de inicio, usa la opción PWA.

---

**¡Disfruta tu app!** 🎉
