# 📱 NÚCLEO FAMILIAR - App Móvil

## ✅ APK Generado Exitosamente

Tu aplicación móvil nativa está lista para instalar.

### 📥 Descarga e Instalación

**Opción 1: Instalar APK directamente en tu celular Samsung**

1. Copia el archivo `NucleoFamiliar.apk` a tu celular:
   - Conecta el celular por USB y copia el archivo
   - O súbelo a Google Drive y descárgalo en el celular
   - O envíatelo por WhatsApp/Email

2. En tu celular, ve a Ajustes → Seguridad → Permitir instalación de fuentes desconocidas

3. Abre el archivo APK desde el administrador de archivos

4. Toca "Instalar" y espera a que termine

5. ¡Listo! Abre la app desde tu pantalla de inicio

---

**Opción 2: Instalar como PWA (más rápido)**

1. Abre Chrome en tu celular

2. Ve a la URL de tu aplicación web

3. Toca los 3 puntos (menú) → "Instalar aplicación" o "Agregar a pantalla de inicio"

4. La app se instalará como una app nativa con icono en tu pantalla

---

### 🔄 Cómo Actualizar la App

**Para PWA (Recomendado):**
- Las actualizaciones son automáticas
- Solo cierra y vuelve a abrir la app

**Para APK:**
1. Modifica el código en `/workspace/src/`
2. Ejecuta: `npm run build`
3. Ejecuta: `npx cap sync android`
4. Ejecuta: `cd android && ./gradlew assembleDebug`
5. Copia el nuevo APK: `android/app/build/outputs/apk/debug/app-debug.apk`
6. Instala la nueva versión en tu celular (sobrescribe la anterior)

---

### 🎯 Características Incluidas

✅ **Widgets Personalizables**
- 6 temas diferentes (Claro, Oscuro, Azul, Verde, Rosa, Morado)
- 4 formatos de widget (Compacto, Mediano, Grande, Lista)
- Configuración guardada automáticamente

✅ **Notificaciones Push**
- Recordatorios de tareas
- Alertas de consecuencias
- Notificaciones de logros

✅ **Modo Offline**
- Funciona sin internet
- Sincronización automática al reconectar

✅ **Gamificación**
- Sistema de puntos y niveles
- Rachas diarias
- Recompensas y logros

✅ **Multiusuario Familiar**
- Gestión de familia
- Roles (Admin, Padre, Hijo)
- Tareas compartidas

---

### 📂 Ubicación del APK

El archivo APK está en:
```
/workspace/NucleoFamiliar.apk
```

Tamaño: ~6.2 MB

---

### 🛠️ Soporte

Si tienes problemas con la instalación:
1. Verifica que tengas Android 8.0 o superior
2. Activa "Fuentes desconocidas" en ajustes de seguridad
3. Si usas PWA, asegúrate de usar Chrome o Edge

---

**¡Disfruta tu app Núcleo Familiar!** 🎉
