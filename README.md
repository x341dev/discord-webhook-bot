# Discord Webhook Bot

![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-blue?style=flat-square&logo=typescript)
![Discord.js](https://img.shields.io/badge/Discord.js-14.14.0-5865F2?style=flat-square&logo=discord)
![Node.js](https://img.shields.io/badge/Node.js-Bun-000000?style=flat-square&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)

Bot de Discord para gestionar webhooks de GitHub de manera sencilla directamente desde threads de Discord.

## 📋 Características

- ✅ **Crear webhooks**: Genera automáticamente webhooks de GitHub en threads
- 🔍 **Ver detalles**: Consulta la información del webhook actual
- 🗑️ **Eliminar webhooks**: Borra webhooks de forma segura
- 🔄 **Recrear webhooks**: Regenera webhooks manteniendo la configuración
- 🔐 **Validación de permisos**: Solo usuarios con permisos específicos pueden usar los comandos
- 🎯 **Integración GitHub**: URLs de webhook automáticamente formateadas para GitHub

## 🚀 Requisitos Previos

- **Node.js 18+** (recomendado) o **Bun** (motor de ejecución moderno)
- **Discord Bot Token**: Obtén uno en el [Developer Portal de Discord](https://discord.com/developers/applications)
- **Permisos en Discord**: El bot requiere permiso `Manage Webhooks` en los servidores

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/x341dev/discord-webhook-bot.git
cd discord-webhook-bot
```

### 2. Instalar dependencias

Con **npm**:
```bash
npm install
```

Con **Bun**:
```bash
bun install
```

## ⚙️ Configuración del Entorno

### 1. Crear archivo `.env`

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env  # Si existe el archivo de ejemplo
# o crea uno nuevo manualmente
```

### 2. Variables de entorno necesarias

```env
# Token del bot de Discord
DISCORD_TOKEN=tu_token_aqui

# ID de la aplicación Discord (opcional pero recomendado)
DISCORD_CLIENT_ID=tu_client_id_aqui

# ID del servidor de desarrollo (opcional, para desplegar comandos rápidamente)
DISCORD_GUILD_ID=tu_guild_id_aqui
```

### Obtener tus credenciales

1. **DISCORD_TOKEN**: Ve a [Discord Developer Portal](https://discord.com/developers/applications) → Tu aplicación → Token → Copiar
2. **DISCORD_CLIENT_ID**: En la misma página, ve a la sección General y copia el ID de aplicación
3. **DISCORD_GUILD_ID**: En Discord, sigue: Configuración del servidor → Solapa "Avanzado" → Activar modo desarrollador → Clic derecho en el servidor → Copiar ID

## 🛠️ Scripts Disponibles

### Desarrollo

```bash
# Ejecuta el bot en modo watch (reinicia automáticamente al cambiar archivos)
npm run dev
# o con Bun
bun run dev
```

### Producción

```bash
# Ejecuta el bot normalmente
npm start
# o con Bun
bun start
```

### Desplegar Comandos

```bash
# Registra/actualiza los comandos slash en Discord
npm run deploy
# o con Bun
bun run deploy
```

## 📋 Comandos del Bot

Todos los comandos funcionan como **slash commands** (`/`) en Discord.

### `/create_webhook`
Crea un nuevo webhook de GitHub en el thread actual.

**Requisitos:**
- El comando debe ejecutarse en un thread
- El usuario debe ser propietario del thread o tener permisos de "Manage Webhooks"

**Respuesta:** URL del webhook listo para usar en GitHub

### `/see_webhook`
Muestra los detalles del webhook actual en el thread.

**Necesita:** Estar en un thread con webhook existente

**Respuesta:** Nombre y URL del webhook

### `/delete_webhook`
Elimina el webhook del thread actual.

**Requisitos:** Permisos de administración del thread

**Respuesta:** Confirmación de eliminación

### `/recreate_webhook`
Regenera el webhook, invalidando la URL anterior.

**Requisitos:** Permisos de administración del thread

**Respuesta:** Nueva URL del webhook

## 📁 Estructura del Proyecto

```
discord-webhook-bot/
├── src/
│   ├── commands/              # Comandos slash del bot
│   │   ├── create_webhook.ts
│   │   ├── delete_webhook.ts
│   │   ├── recreate_webhook.ts
│   │   └── see_webhook.ts
│   ├── services/              # Lógica de negocio
│   │   └── webhookService.ts
│   ├── utils/                 # Utilidades y validaciones
│   │   └── validator.ts
│   ├── index.ts               # Punto de entrada principal
│   └── deploy-commands.ts     # Script de despliegue de comandos
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Componentes Principales

### `webhookService.ts`
Gestión de webhooks de Discord:
- `buildGitHubWebhookUrl()`: Genera URLs de webhook formateadas para GitHub
- `findThreadWebhook()`: Busca webhooks existentes
- `createThreadWebhook()`: Crea nuevos webhooks
- `deleteThreadWebhook()`: Elimina webhooks

### `validator.ts`
Validación de contexto:
- Verifica que el comando se use en threads
- Valida permisos del usuario
- Asegura que el canal sea el designado

## 🛡️ Seguridad

- Los webhooks se crean con nombres específicos basados en el ID del thread
- Solo usuarios con permisos adecuados pueden gestionar webhooks
- Las URLs de webhook incluyen tokens únicos para cada thread
- Los mensajes de respuesta son efímeros (solo el usuario los ve)

## 🚦 Configuración en GitHub

1. Ve a tu repositorio → Configuración → Webhooks → Agregar webhook
2. Usa la URL proporcionada por el comando `/create_webhook`
3. Selecciona los eventos que deseas monitorear (ej: push, pull requests, etc.)
4. Discord recibirá notificaciones automáticamente en el thread

## 📚 Tecnologías Utilizadas

- **[Discord.js](https://discord.js.org/)** - Biblioteca cliente para Discord
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado seguro para JavaScript
- **[Bun](https://bun.sh/)** - Motor de ejecución moderno
- **[dotenv](https://github.com/motdotla/dotenv)** - Gestión de variables de entorno

## 🤝 Contribuir

Aportaciones bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -am "Añade mejora"`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver archivo LICENSE para más detalles.

## 📞 Soporte

Si encuentras problemas:

1. Verifica que tu token de Discord es válido
2. Asegúrate de que el bot tiene los permisos necesarios
3. Revisa los logs de la consola para mensajes de error
4. Abre un issue en el repositorio

## 🔗 Enlaces Útiles

- [Discord Developer Portal](https://discord.com/developers/applications)
- [Documentación de Discord.js](https://discord.js.org/)
- [Documentación de GitHub Webhooks](https://docs.github.com/en/developers/webhooks-and-events/webhooks)
- [Guía de integración GitHub-Discord](https://gist.github.com/jagrosh/5b1761213e33fc5b54ec7f6379034a22)

---

**Hecho con ❤️ para facilitar la integración entre GitHub y Discord**