# ElectraVisits - Frontend

## Link de la app:  https://agreeable-ocean-01fdfb50f-preview.eastus2.1.azurestaticapps.net

Sistema de agendamiento de visitas técnicas de **Celsia** desarrollado con React + TypeScript + Vite.

## 📋 Descripción

ElectraVisits es una aplicación frontend moderna que permite a los clientes agendar visitas técnicas de manera pública, y a los operadores gestionar las citas a través de un panel protegido con autenticación.

## 🎨 Características

### Funcionalidades Públicas
- **Agendamiento de Citas**: Formulario público para agendar visitas técnicas
- Selección de fecha y franja horaria (AM/PM)
- Validación de formularios en tiempo real
- Confirmación visual de cita agendada

### Panel de Operaciones (Protegido)
- **Autenticación JWT** con refresh token automático
- Búsqueda de citas por NIC
- Tabla de citas con información detallada
- Actualización de estado (Confirmar/Cancelar)
- Modal de confirmación para cambios

### Diseño
- **Paleta Celsia**: Tonos naranja/amarillo (energía solar) con acentos verdes/azules
- Tipografía moderna: **Inter** de Google Fonts
- Logo placeholder con ícono de rayo (SVG inline)
- **Responsive design** 
- Animaciones suaves y micro-interacciones
- Diseño premium con sombras y gradientes

## 🛠️ Tecnologías

- **React 18** + TypeScript
- **Vite** (build tool)
- **React Router** v6 (routing)
- **Axios** (HTTP client con interceptores)
- **CSS puro** (sin frameworks, diseño custom)

## 📁 Arquitectura de Componentes

```
src/
├── app/
│   ├── App.tsx           # Componente raíz con Header y Outlet
│   └── router.tsx        # Configuración de rutas
├── pages/
│   ├── PublicSchedulePage.tsx    # Página pública de agendamiento
│   ├── LoginPage.tsx              # Página de login
│   └── OpsDashboardPage.tsx       # Panel de operaciones (protegido)
├── components/
│   ├── layout/
│   │   ├── Header.tsx             # Header con branding y navegación
│   │   └── Container.tsx          # Wrapper de contenido
│   ├── common/
│   │   ├── TextInput.tsx         # Input reutilizable
│   │   ├── Select.tsx            # Dropdown reutilizable
│   │   ├── Button.tsx            # Botón reutilizable
│   │   ├── Alert.tsx             # Mensajes de alerta
│   │   └── Loader.tsx            # Spinner de carga
│   ├── schedule/
│   │   ├── ScheduleForm.tsx        # Formulario de agendamiento
│   │   ├── TimeSlotSelector.tsx    # Selector de franja horaria
│   │   └── ScheduleResultCard.tsx  # Confirmación de cita
│   └── ops/
│       ├── NicSearchBar.tsx        # Barra de búsqueda por NIC
│       ├── AppointmentsTable.tsx   # Tabla de citas
│       ├── StatusBadge.tsx         # Badge de estado
│       └── UpdateStatusModal.tsx   # Modal actualizar estado
├── services/
│   ├── api.ts              # Cliente Axios con interceptores
│   ├── auth.ts             # Servicios de autenticación
│   └── appointments.ts     # Servicios de citas
├── types/
│   ├── auth.ts             # Tipos de autenticación
│   └── appointments.ts     # Tipos de citas
├── utils/
│   ├── storage.ts          # Manejo de localStorage
│   └── validators.ts       # Validaciones de formularios
└── styles/
    └── index.css           # Estilos globales
```

## 🚀 Instalación y Ejecución

### Requisitos Previos

- **Node.js** >= 16.x
- **npm** >= 7.x
- Backend .NET corriendo en `http://localhost:5033`

### Pasos de Instalación

1. **Clonar/Descargar** el proyecto (ya está en tu carpeta):
```bash
cd C:\Users\Jero\Desktop\ElectraVisits-Frontend
```

2. **Instalar dependencias** (ya instaladas):
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**:
```bash
npm run dev
```

4. Abrir en el navegador: `http://localhost:5173`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Genera build de producción
- `npm run preview` - Preview del build de producción
- `npm run lint` - Ejecuta ESLint

## 🔌 Configuración del Backend

El frontend está configurado para consumir la API en:
```
http://localhost:5033
```

Si necesitas cambiar la URL del backend, edita:
```typescript
// src/services/api.ts
export const BASE_URL = 'http://localhost:5033';
```

## 🔐 Autenticación

### Endpoints de Auth

**Login**
```
POST /api/auth/login
Body: { "email": "admin@test.com", "password": "123456" }
```

**Register**
```
POST /api/auth/register
Body: { "email": "user@test.com", "password": "123456" }
```

**Refresh Token** (automático en interceptor)
```
POST /api/auth/refresh
Body: { "refreshToken": "..." }
```

**Logout**
```
POST /api/auth/logout
Headers: Authorization Bearer <token>
Body: { "refreshToken": "..." }
```

### Flujo de Refresh Automático

El cliente Axios incluye un interceptor que:
1. Detecta respuestas **401 Unauthorized**
2. Intenta refrescar el token automáticamente
3. Reintenta la request original con el nuevo token
4. Si el refresh falla, limpia la sesión y redirige a `/login`

Ver implementación en: `src/services/api.ts`

## 📝 Endpoints de Appointments

**Crear Cita (PÚBLICO)**
```
POST /api/appointments
Body: {
  "nic": "123456",
  "customerName": "Jeronimo Parra",
  "date": "2026-02-20",
  "timeSlot": 1  // 1=AM, 2=PM
}
```

**Listar Citas por NIC (PROTEGIDO)**
```
GET /api/appointments?nic=123456
Headers: Authorization Bearer <token>
```

**Actualizar Estado (PROTEGIDO)**
```
PATCH /api/appointments/{id}/status
Headers: Authorization Bearer <token>
Body: { "status": 2 }  // 1=Confirmed, 2=Cancelled
```

## 🎯 Rutas de la Aplicación

| Ruta | Descripción | Protegida |
|------|-------------|-----------|
| `/` | Página pública de agendamiento | ❌ No |
| `/login` | Página de inicio de sesión | ❌ No |
| `/ops` | Panel de operaciones | ✅ Sí |

## 🧪 Credenciales de Prueba

Usa las siguientes credenciales para acceder al panel de operaciones (asumiendo que el backend las tiene configuradas):

**Administrador:**
- Email: `admin@test.com`
- Password: `123456`

**Operador:**
- Email: `user@test.com`
- Password: `123456`

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 **Mobile**: 320px - 640px
- 📱 **Tablet**: 640px - 1024px
- 💻 **Desktop**: 1024px+

## 🎨 Paleta de Colores (Celsia)

```css
--primary: #f7941d
--primary-light: #ffb347

--success: #28a745
--info: #17a2b8

--danger: #dc3545
--secondary: #e0e0e0
--background: #fef9f3
```

## 📄 Validaciones

El frontend incluye validaciones en tiempo real:

- **NIC**: Requerido, mínimo 3 caracteres
- **Nombre**: Requerido
- **Fecha**: Requerida, no puede ser pasada
- **Franja horaria**: Requerida
- **Email**: Formato válido
- **Password**: Mínimo 6 caracteres

## 🐛 Debug y Logs

Los errores se logean en la consola del navegador. Para ver logs:
1. Abre DevTools (F12)
2. Ve a la pestaña **Console**
3. Los errores de API se muestran con `console.error()`

## 🚧 Mejoras Futuras (Opcional)

- [ ] Integrar React Hook Form para validaciones más robustas
- [ ] Agregar tests con Vitest o Jest
- [ ] Implementar paginación en la tabla de citas
- [ ] Agregar filtros avanzados (por fecha, estado)
- [ ] Notificaciones push con Web Notifications API
- [ ] Exportar tabla a CSV/Excel
- [ ] Dark mode

## 👨‍💻 Nivel de Código

Este proyecto está implementado a **nivel junior**:
- Código simple y legible
- Arquitectura clara de componentes
- Manejo de estado con `useState` y `useEffect`
- Buenas prácticas pero sin abstracciones complejas


**Desarrollado para Celsia por Jerónimo Parra Quintero** ⚡
