# Generators e Iterators - Respuesta

## Código

```javascript
function* numbers() {
  console.log('Start');
  yield 1;
  console.log('Middle');
  yield 2;
  console.log('End');
  return 3;
}

const gen = numbers();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
```

## Respuesta

```
Start
{ value: 1, done: false }
Middle
{ value: 2, done: false }
End
{ value: 3, done: true }
{ value: undefined, done: true }
```

## Explicación

### `const gen = numbers()` → NO ejecuta la función

- Crear un generator NO ejecuta su código
- Retorna un **iterator** (objeto con método `next()`)
- El código está "pausado" al inicio

### Primera llamada: `gen.next()`

1. Ejecuta hasta el primer `yield`
2. Imprime "Start"
3. Pausa en `yield 1`
4. Retorna `{ value: 1, done: false }`

### Segunda llamada: `gen.next()`

1. Continúa desde donde pausó
2. Imprime "Middle"
3. Pausa en `yield 2`
4. Retorna `{ value: 2, done: false }`

### Tercera llamada: `gen.next()`

1. Continúa desde donde pausó
2. Imprime "End"
3. Ejecuta `return 3`
4. Retorna `{ value: 3, done: true }` ← `done: true` porque terminó

### Cuarta llamada: `gen.next()`

- El generator ya terminó
- Retorna `{ value: undefined, done: true }`

---

## CÓMO FUNCIONAN LOS GENERATORS

### `yield` pausa la ejecución

```javascript
function* pausable() {
  console.log('A');
  yield 1;
  console.log('B');
  yield 2;
  console.log('C');
}

const gen = pausable();
// No imprime nada todavía

gen.next(); // Imprime "A", retorna { value: 1, done: false }
gen.next(); // Imprime "B", retorna { value: 2, done: false }
gen.next(); // Imprime "C", retorna { value: undefined, done: true }
```

### `next()` puede enviar valores al generator (comunicación bidireccional)

```javascript
function* conversation() {
  const name = yield '¿Cómo te llamas?'; // Envía pregunta, pausa, recibe respuesta

  const age = yield `Hola ${name}, ¿cuántos años tienes?`; // Envía saludo, pausa, recibe edad

  return `${name} tiene ${age} años`;
}

const gen = conversation();

console.log(gen.next().value);        // "¿Cómo te llamas?"
console.log(gen.next('Alice').value); // "Hola Alice, ¿cuántos años tienes?"
console.log(gen.next(25).value);      // "Alice tiene 25 años"
```

**Clave**:
- `yield valor` → envía `valor` hacia afuera Y pausa
- `next(dato)` → envía `dato` hacia adentro (al último yield) Y reanuda
- Comunicación bidireccional: envía y recibe en cada yield

---

## CASOS DE USO

### 1. Secuencias infinitas (sin consumir memoria)

```javascript
function* infiniteSequence() {
  let i = 0;
  while (true) {
    yield i++;
  }
}

const seq = infiniteSequence();
seq.next().value; // 0
seq.next().value; // 1
seq.next().value; // 2
// Puede continuar infinitamente
```

### 2. Lazy evaluation

```javascript
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const fib = fibonacci();
fib.next().value; // 0
fib.next().value; // 1
fib.next().value; // 1
fib.next().value; // 2
```

### 3. Implementar async/await (cómo funcionaba antes de ser nativo)

**Versión simple** - Ejecutor de generators con Promises:

```javascript
function run(generatorFn) {
  const gen = generatorFn();

  function step(nextValue) {
    const result = gen.next(nextValue);

    if (result.done) return result.value;

    // Si es Promise, espera y continúa
    result.value.then(value => step(value));
  }

  step();
}

// Simular API
function delay(ms, value) {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

// Generator que actúa como async/await
function* fetchData() {
  console.log('Fetching user...');
  const user = yield delay(100, { name: 'Alice' }); // Pausa hasta que resuelva
  console.log('User:', user);

  console.log('Fetching posts...');
  const posts = yield delay(100, ['post1', 'post2']); // Pausa hasta que resuelva
  console.log('Posts:', posts);

  return { user, posts };
}

run(fetchData);
// Imprime:
// Fetching user...
// User: { name: 'Alice' }
// Fetching posts...
// Posts: ['post1', 'post2']
```

**Equivalente moderno**:

```javascript
async function fetchData() {
  console.log('Fetching user...');
  const user = await delay(100, { name: 'Alice' });
  console.log('User:', user);

  console.log('Fetching posts...');
  const posts = await delay(100, ['post1', 'post2']);
  console.log('Posts:', posts);

  return { user, posts };
}
```

**async/await es syntactic sugar sobre generators + promises**

---

## PROTOCOLO ITERATOR

Los generators son iterables:

```javascript
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

// for...of llama .next() automáticamente
for (const num of numbers()) {
  console.log(num); // 1, 2, 3
}

// Spread operator
const arr = [...numbers()]; // [1, 2, 3]
```

---

## MODELO MENTAL

**Generator = Función pausable con comunicación bidireccional**

```
function* gen() {
  const x = yield A;  // Envía A, pausa, recibe valor → x
  const y = yield B;  // Envía B, pausa, recibe valor → y
}

gen.next()     → ejecuta hasta yield A → retorna { value: A, done: false }
gen.next(10)   → x = 10, ejecuta hasta yield B → retorna { value: B, done: false }
gen.next(20)   → y = 20, termina → retorna { value: undefined, done: true }
```

**Reglas:**
- `yield value` → pausa y envía `value` hacia afuera
- `next(arg)` → reanuda y envía `arg` hacia adentro (al último yield)
- Base de async/await (comunicación bidireccional con Promises)
