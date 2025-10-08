# Scope Léxico y Closures - Respuesta

## VERSIÓN A - Con counter DENTRO de createModule()

```javascript
function createModule() {
  let counter = 0;  // ← Variable LOCAL

  return {
    increment() {
      counter++;
      return this;
    },
    getValue() {
      return counter;
    }
  };
}

const module1 = createModule();
const module2 = createModule();

module1.increment().increment();
console.log(module1.getValue());
console.log(module2.getValue());

const incrementOfModule1 = module1.increment;
incrementOfModule1();
console.log(module1.getValue());
```

### VERSIÓN A - Respuesta

```
2
0
3
```

### Explicación

- Cada módulo tiene su **PROPIO** counter (variable local en createModule)
- module1 y module2 son **INDEPENDIENTES**
- incrementOfModule1 sigue cerrando sobre el counter LOCAL de module1

---

## VERSIÓN B - Con counter FUERA de createModule()

```javascript
let counter = 0;

function createModule() {
  // ← NO hay variable local

  return {
    increment() {
      counter++;  // ← Busca en scope superior → encuentra la variable de arriba
      return this;
    },
    getValue() {
      return counter;
    }
  };
}

const module1 = createModule();
const module2 = createModule();

module1.increment().increment();
console.log(module1.getValue());
console.log(module2.getValue());

const incrementOfModule1 = module1.increment;
incrementOfModule1();
console.log(module1.getValue());
```

### VERSIÓN B - Respuesta

```
2
2
3
3
```

### Explicación

- NO hay counter local, las funciones buscan en el scope PADRE
- Encuentran el counter del scope superior (0)
- module1 y module2 **COMPARTEN** la misma variable
- Todos modifican el mismo counter

---

## MODELO MENTAL - SCOPE CHAIN

### Cuando JavaScript busca una variable

1. Busca en el scope **LOCAL** de la función
2. Si no la encuentra, sube al scope donde fue **DEFINIDA** (no ejecutada)
3. Repite hasta llegar al scope global
4. Si no existe → `ReferenceError`

### CLOSURES

- Las funciones capturan **REFERENCIAS** a variables (no valores)
- El closure se establece donde la función es **DEFINIDA**
- Si varias funciones cierran sobre la misma variable, la **COMPARTEN**

---

## CASOS DE USO REALES

### 1. REACT HOOKS (useState simplificado)

Así funciona React por dentro - cada hook mantiene estado mediante closures:

```javascript
let currentHookIndex = 0;
const hooks = []; // Array global que mantiene TODOS los estados

function useState(initialValue) {
  const hookIndex = currentHookIndex; // ← Captura el índice ACTUAL

  if (hooks[hookIndex] === undefined) {
    hooks[hookIndex] = initialValue;
  }

  const setState = (newValue) => {
    hooks[hookIndex] = newValue; // ← Closure sobre hookIndex específico
    render(); // re-renderiza el componente
  };

  currentHookIndex++;
  return [hooks[hookIndex], setState];
}

// Cada setState "recuerda" su posición en el array mediante closure
// Por eso React exige llamar hooks en el mismo orden siempre
```

### 2. MEMOIZACIÓN (lodash/ramda style)

El closure mantiene un caché privado que persiste entre llamadas:

```javascript
function memoize(fn) {
  const cache = new Map(); // ← Closure privado, inaccesible desde fuera

  return function(...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key); // Retorna del caché (rápido)
    }

    const result = fn(...args); // Calcula solo si no está en caché
    cache.set(key, result);
    return result;
  };
}

// El cache persiste entre llamadas:
const fibonacci = memoize((n) => n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2));
fibonacci(100); // Calcula y cachea
fibonacci(100); // Instantáneo - usa el caché del closure
```
