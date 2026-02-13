# Event Loop - Respuesta

## Código

```javascript
Promise.resolve()
    .then(() => console.log(1));

queueMicrotask(() => console.log(2));

setTimeout(() => console.log(3), 0);

console.log(4);

new Promise(() => console.log(5));

(async () => console.log(6))();
```

## Respuesta

```
4
5
6
1
2
3
```

## Explicación

### CÓDIGO SÍNCRONO (se ejecuta inmediatamente):

- `console.log(4)` - llamada directa
- `new Promise(executor)` - el **CONSTRUCTOR** ejecuta el executor INMEDIATAMENTE
  - Por eso `console.log(5)` es síncrono
- `async function()` - se invoca síncronamente hasta el primer `await`
  - Por eso `console.log(6)` es síncrono

### CÓDIGO ASÍNCRONO (se agenda para después):

- `.then(callback)` - **SIEMPRE** es asíncrono (microtask), incluso si la Promise ya está resuelta
  - Por eso `console.log(1)` espera
- `queueMicrotask(callback)` - explícitamente agenda una microtask
  - Por eso `console.log(2)` espera
- `setTimeout(callback, 0)` - agenda una macrotask
  - Por eso `console.log(3)` espera más

### MICROTASKS vs MACROTASKS:

- **Microtasks**: `Promise.then/catch/finally`, `queueMicrotask`, `async/await`, `fetch().then()`
  - Se ejecutan **TODAS** antes de pasar a la siguiente macrotask
- **Macrotasks**: `setTimeout`, `setInterval`, `setImmediate`, I/O, APIs del navegador (UI events, etc)
  - Se ejecuta **UNA** por ciclo del event loop

### MODELO MENTAL del Event Loop:

1. Ejecuta todo el código síncrono del call stack
2. Ejecuta **TODAS** las microtasks en cola
3. Ejecuta **UNA** macrotask
4. Vuelve al paso 2

---

## ⚠️ PELIGRO: Microtasks Infinitas

Las microtasks pueden agendar otras microtasks. Esto puede crear un **loop infinito** que congela el programa:

```javascript
let i = 0;

function recursiveMicrotask() {
  console.log(i++);
  Promise.resolve().then(recursiveMicrotask); // Agenda otra microtask
}

setTimeout(() => console.log('setTimeout NUNCA se ejecuta'), 0);

recursiveMicrotask();

// Resultado: 0, 1, 2, 3, 4, 5... (infinito)
// El setTimeout NUNCA se ejecuta porque:
// - Las microtasks se vacían ANTES de ejecutar macrotasks
// - Cada microtask agenda otra microtask
// - La cola de microtasks nunca se vacía
// - El event loop nunca pasa al paso 3 (ejecutar macrotask)
```
this line is a mistake
### Por qué esto congela el programa:

```
Event Loop intenta:
1. Ejecuta código síncrono
2. Ejecuta TODAS las microtasks:
   - Ejecuta microtask 1 → agenda microtask 2
   - Ejecuta microtask 2 → agenda microtask 3
   - Ejecuta microtask 3 → agenda microtask 4
   - ... (infinito, nunca termina de vaciar la cola)
3. ❌ NUNCA llega aquí (ejecutar macrotask)
4. ❌ NUNCA llega aquí (volver al paso 2)
```

### Consecuencias reales:

- **UI congelada**: No se procesan eventos de usuario (clicks, scroll, etc.)
- **Rendering bloqueado**: El navegador no puede pintar frames
- **setTimeout/setInterval no se ejecutan**: Están en la cola de macrotasks
- **Pestaña no responde**: El navegador puede mostrar "Page Unresponsive"

### Comparación con loop infinito de macrotasks:

```javascript
// Macrotasks infinitas - NO congela (permite interacción)
function recursiveMacrotask() {
  setTimeout(recursiveMacrotask, 0);
}

recursiveMacrotask();

// Aunque es infinito:
// - Se ejecuta UNA macrotask por ciclo
// - El navegador puede renderizar entre macrotasks
// - La UI sigue responsive (lenta, pero no congelada)
```

**Regla de oro**: Las microtasks bloquean, las macrotasks no.
