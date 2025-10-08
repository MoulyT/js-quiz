# Event Loop (Versión B) - Respuesta

## Código

```javascript
setTimeout(() => console.log(1));

Promise.resolve().then(() => console.log(2));

Promise.resolve()
    .then(() => setTimeout(() => console.log(3)));

new Promise(() => console.log(4));

setTimeout(() => console.log(5));
```

## Respuesta

```
4
2
1
5
3
```

## Explicación

### Fase Síncrona:

1. `setTimeout(() => console.log(1))` → Agenda macrotask #1
2. `Promise.resolve().then(...)` → Agenda microtask #1 (console.log(2))
3. `Promise.resolve().then(...)` → Agenda microtask #2 (que a su vez agendará un setTimeout)
4. `new Promise(() => console.log(4))` → **EJECUTA síncronamente** → Imprime **4**
5. `setTimeout(() => console.log(5))` → Agenda macrotask #2

### Fase de Microtasks (vaciar TODAS antes de pasar a macrotasks):

6. Ejecuta microtask #1 → Imprime **2**
7. Ejecuta microtask #2 → Ejecuta `setTimeout(() => console.log(3))` → Agenda macrotask #3

### Fase de Macrotasks (una por ciclo):

8. Ejecuta macrotask #1 → Imprime **1**
9. Chequea microtasks (vacía)
10. Ejecuta macrotask #2 → Imprime **5**
11. Chequea microtasks (vacía)
12. Ejecuta macrotask #3 → Imprime **3**

---

## Conceptos Clave

### 1. Constructor de Promise es SÍNCRONO

```javascript
new Promise(() => console.log('ejecuta ahora')); // Se ejecuta inmediatamente
// vs
Promise.resolve().then(() => console.log('ejecuta después')); // Microtask
```

### 2. Microtasks pueden agendar Macrotasks

```javascript
Promise.resolve()
  .then(() => {
    setTimeout(() => console.log('macrotask desde microtask'));
  });

// La microtask se ejecuta primero
// Pero el setTimeout que agenda va DESPUÉS de las macrotasks ya pendientes
```

### 3. El Event Loop prioriza Microtasks

```
Ciclo del Event Loop:
1. Ejecuta TODO el código síncrono
2. Ejecuta TODAS las microtasks (hasta vaciar la cola)
3. Ejecuta UNA macrotask
4. Vuelve al paso 2
```

---

## Orden de Ejecución Completo

```
FASE SÍNCRONA:
└─ new Promise(() => console.log(4))  → 4

MICROTASKS (todas):
├─ .then(() => console.log(2))        → 2
└─ .then(() => setTimeout(...))       → Agenda setTimeout(3)

MACROTASKS (una por ciclo):
├─ setTimeout(1)                      → 1
├─ [chequea microtasks: vacía]
├─ setTimeout(5)                      → 5
├─ [chequea microtasks: vacía]
└─ setTimeout(3)                      → 3
```

---

## MODELO MENTAL

**Diferencias clave con versión A:**

- **Promise constructor** ejecuta inmediatamente (síncrono)
- **Microtasks pueden agendar macrotasks** (pero se ejecutan después de las macrotasks ya pendientes)
- El setTimeout agendado desde una microtask va **al final de la cola** de macrotasks

**Regla de oro:**
1. Código síncrono primero (incluyendo constructores de Promise)
2. Todas las microtasks
3. Una macrotask
4. Repite desde el paso 2
