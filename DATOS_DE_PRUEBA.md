# 🧪 DATOS DE PRUEBA - ElectraVisits

Este archivo contiene datos de ejemplo para probar la aplicación.

## 👤 Credenciales de Usuario

### Administrador
```
Email: admin@test.com
Password: 123456
Roles: ["Admin"]
```

### Operador
```
Email: user@test.com
Password: 123456
Roles: ["Operations"]
```

### Nuevo Usuario (Register)
```
Email: test@celsia.com
Password: 123456
Roles: ["Operations"] (por defecto)
```

---

## 📋 Datos de Clientes de Ejemplo

### Cliente 1
```
NIC: 123456
Nombre: Juan Pérez García
```

### Cliente 2
```
NIC: 789012
Nombre: María González López
```

### Cliente 3
```
NIC: 345678
Nombre: Carlos Rodríguez Martínez
```

---

## 📅 Datos de Citas de Ejemplo

### Cita 1 (Para agendar)
```
NIC: 123456
Nombre: Juan Pérez García
Fecha: 2026-02-20 (o cualquier fecha futura)
Franja: AM (1)
Estado esperado: Confirmed
```

### Cita 2 (Para agendar)
```
NIC: 123456
Nombre: Juan Pérez García
Fecha: 2026-02-25
Franja: PM (2)
Estado esperado: Confirmed
```

### Cita 3 (Para agendar)
```
NIC: 789012
Nombre: María González López
Fecha: 2026-02-22
Franja: AM (1)
Estado esperado: Confirmed
```

---

## 🔍 Flujo de Prueba Completo

### 1️⃣ Prueba de Agendamiento Público

1. Ve a `http://localhost:5173`
2. Completa el formulario:
   ```
   NIC: 123456
   Nombre: Juan Pérez García
   Fecha: 2026-02-20
   Franja: Mañana (AM)
   ```
3. Haz clic en "Confirmar cita"
4. Deberías ver una tarjeta de confirmación con:
   - ✅ Mensaje de éxito
   - Detalles de la cita
   - Estado: Confirmed

### 2️⃣ Prueba de Login

1. Ve a `http://localhost:5173/login`
2. Ingresa credenciales:
   ```
   Email: admin@test.com
   Password: 123456
   ```
3. Haz clic en "Ingresar"
4. Deberías ser redirigido a `/ops`

### 3️⃣ Prueba de Búsqueda de Citas

1. En el panel de operaciones (`/ops`)
2. En el campo "Buscar citas por NIC", ingresa:
   ```
   NIC: 123456
   ```
3. Haz clic en "Buscar"
4. Deberías ver una tabla con todas las citas del NIC 123456

### 4️⃣ Prueba de Cambio de Estado

1. En la tabla de citas, localiza una cita con estado "Confirmed"
2. Haz clic en el botón "Cancelar"
3. En el modal, verifica los datos de la cita
4. Haz clic en "Cancelar cita"
5. La tabla se actualizará y el estado cambiará a "Cancelled"
6. Intenta confirmarla de nuevo haciendo clic en "Confirmar"

### 5️⃣ Prueba de Logout

1. En el header, haz clic en "Cerrar Sesión"
2. Deberías ser redirigido a `/login`
3. Intenta acceder a `/ops` directamente
4. Deberías ser redirigido automáticamente a `/login`

### 6️⃣ Prueba de Validaciones

#### Formulario de Agendamiento
1. Intenta enviar el formulario vacío → Deberías ver mensajes de error
2. Ingresa un NIC de menos de 3 caracteres → Error
3. Selecciona una fecha pasada → Error
4. No selecciones franja horaria → Error

#### Formulario de Login
1. Intenta login con email inválido → Error
2. Intenta login con password corto (< 6 chars) → Error
3. Intenta login con credenciales incorrectas → Error del backend

---

## 🧩 Casos de Prueba Específicos

### Caso 1: Cliente con Múltiples Citas
```
1. Agenda 3 citas para el NIC 123456 en diferentes fechas
2. Busca por NIC 123456
3. Verifica que se muestren las 3 citas en la tabla
4. Cancela una de ellas
5. Confirma otra
6. Verifica que los estados se actualicen correctamente
```

### Caso 2: Refresh Token Automático
```
1. Haz login
2. Espera ~60 minutos (o ajusta expiresInSeconds en el backend)
3. Intenta hacer una búsqueda de citas
4. El interceptor debería renovar el token automáticamente
5. La búsqueda debería funcionar sin necesidad de re-login
```

### Caso 3: NIC sin Citas
```
1. Ve a /ops
2. Busca un NIC que no tiene citas (ej: 999999)
3. Deberías ver un mensaje: "No se encontraron citas para este NIC"
```

### Caso 4: Responsive Design
```
1. Abre DevTools (F12)
2. Activa el modo responsive
3. Prueba diferentes tamaños:
   - iPhone SE (375px)
   - iPad (768px)
   - Desktop (1920px)
4. Verifica que todo se vea bien en cada tamaño
```

---

## 📊 Datos para Probar Diferentes Escenarios

### Escenario 1: Cliente frecuente
```
NIC: 111111
Nombre: Pedro Sánchez
Citas: 5 citas en diferentes fechas y franjas
```

### Escenario 2: Cliente nuevo
```
NIC: 222222
Nombre: Ana Torres
Citas: 1 cita reciente
```

### Escenario 3: Cliente sin citas activas
```
NIC: 333333
Nombre: Luis Fernández
Citas: Todas canceladas
```

---

## 🔬 Pruebas de Edge Cases

### 1. Fechas Límite
```
- Fecha de hoy → Debería aceptarse
- Fecha de ayer → Debería rechazarse
- Fecha en 1 año → Debería aceptarse
```

### 2. NICs Especiales
```
- NIC vacío → Error
- NIC con espacios → Debería trimmearse
- NIC alfanumérico → Debería aceptarse (backend valida)
```

### 3. Nombres
```
- Nombre muy largo (100 chars) → Backend valida
- Nombre con caracteres especiales → Debería aceptarse
- Nombre vacío → Error
```

### 4. Franjas Horarias
```
- AM → timeSlot = 1
- PM → timeSlot = 2
- Sin selección → Error
```

---

## 🐛 Pruebas de Manejo de Errores

### Error 1: Backend Caído
```
1. Detén el backend
2. Intenta agendar una cita
3. Deberías ver un mensaje de error claro
4. El loading state debería detenerse
```

### Error 2: Token Inválido
```
1. En DevTools → Application → Local Storage
2. Modifica manualmente el accessToken
3. Intenta buscar citas
4. El interceptor debería intentar refresh
5. Si falla, deberías ser redirigido a login
```

### Error 3: CORS Bloqueado
```
1. Si el backend no tiene CORS configurado
2. Verás errores en la consola del navegador
3. Las requests fallarán
4. Solución: Configurar CORS en el backend para permitir http://localhost:5173
```

---

## 📱 Pruebas de UI/UX

### Verificar:
- [ ] Animaciones suaves al abrir modales
- [ ] Hover effects en botones y cards
- [ ] Loading spinners se muestran durante operaciones asíncronas
- [ ] Mensajes de error desaparecen al hacer clic en X
- [ ] Formularios se limpian después de envío exitoso
- [ ] Breadcrumbs/navegación funciona correctamente
- [ ] Header sticky se mantiene en top al hacer scroll
- [ ] Tablas son scrolleables en mobile

### Paleta de Colores:
- [ ] Naranja/amarillo predomina (#f7941d)
- [ ] Gradientes se ven suaves
- [ ] Contraste de texto es legible
- [ ] Estados (hover, active, disabled) son visibles

---

## 🔐 Pruebas de Seguridad (Básicas)

### Verificar:
- [ ] No se puede acceder a /ops sin login
- [ ] Tokens se guardan en localStorage (no cookies por ahora)
- [ ] Logout limpia todos los tokens
- [ ] Refresh token se usa automáticamente
- [ ] Credenciales incorrectas no permiten login

---

## 📈 Métricas de Rendimiento (Aproximadas)

### Tiempos Esperados:
- Carga inicial: < 2 segundos
- Agendamiento de cita: < 1 segundo
- Login: < 500ms
- Búsqueda de citas: < 500ms
- Cambio de estado: < 500ms

*Nota: Los tiempos dependen del backend y la red*

---

## 🎯 Checklist de Pruebas Mínimas

Antes de considerar el proyecto listo, verifica:

- [ ] Puedo agendar una cita desde la página pública
- [ ] Recibo confirmación visual de la cita agendada
- [ ] Puedo hacer login con credenciales válidas
- [ ] Soy redirigido a /ops después del login
- [ ] Puedo buscar citas por NIC
- [ ] La tabla muestra las citas correctamente
- [ ] Puedo cancelar una cita confirmada
- [ ] Puedo confirmar una cita cancelada
- [ ] El modal muestra los datos correctos
- [ ] Puedo hacer logout
- [ ] No puedo acceder a /ops sin estar logueado
- [ ] Los errores se muestran claramente
- [ ] Los loaders se muestran durante cargas
- [ ] El diseño es responsive
- [ ] Los colores siguen la paleta de Celsia

---

## 📞 Contacto para Soporte

Si encuentras algún problema durante las pruebas:
1. Revisa la consola del navegador (F12)
2. Verifica que el backend esté corriendo
3. Verifica la configuración de CORS
4. Revisa los Network requests en DevTools

---

**¡Buenas pruebas! 🧪🚀**
