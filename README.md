# JavaScript Quiz - Conceptos Avanzados

Colección de ejercicios educativos sobre el funcionamiento interno de JavaScript para desarrolladores experimentados.

## Objetivo

Estos ejercicios están diseñados para construir un **modelo mental correcto** de cómo funciona JavaScript a bajo nivel, más allá de la sintaxis básica.

## Ejercicios

### 01. Event Loop

Microtasks vs macrotasks, orden de ejecución asíncrona.

- **Versión A**: [`01-event-loop.js`](01-event-loop.js) → [`Respuesta`](01-event-loop-answer.md)
- **Versión B**: [`01-event-loop-b.js`](01-event-loop-b.js) → [`Respuesta`](01-event-loop-b-answer.md)

**Conceptos**: Microtasks, macrotasks, Promise constructor, event loop phases

---

### 02. Scope Léxico y Closures

¿A qué variables accede una función? Scope chain y encapsulación.

- **Versión A**: [`02-scope-closure-a.js`](02-scope-closure-a.js)
- **Versión B**: [`02-scope-closure-b.js`](02-scope-closure-b.js)
- **Respuesta**: [`02-scope-closure-answer.md`](02-scope-closure-answer.md)

**Conceptos**: Scope léxico, closures, privacidad, React hooks, memoización

---

### 03. This Binding

¿Qué es `this` en diferentes contextos?

- **Ejercicio**: [`03-this-binding.js`](03-this-binding.js) → [`Respuesta`](03-this-binding-answer.md)

**Conceptos**: Regular functions vs arrow functions, context binding, método vs función

---

### 04. Garbage Collector

¿Qué objetos pueden ser recolectados?

- **Ejercicio**: [`04-garbage-collector.js`](04-garbage-collector.js) → [`Respuesta`](04-garbage-collector-answer.md)

**Conceptos**: Mark-and-sweep, generational GC, minor vs major GC, performance

---

### 05. Prototype Chain

¿Cómo busca JavaScript propiedades? Herencia prototipal.

- **Ejercicio**: [`05-prototype-chain.js`](05-prototype-chain.js) → [`Respuesta`](05-prototype-chain-answer.md)

**Conceptos**: Prototype chain, `[[Prototype]]`, `[[Scopes]]`, lookup de propiedades

---

### 06. Hoisting y Temporal Dead Zone

¿Cuándo existen las variables?

- **Ejercicio**: [`06-hoisting-tdz.js`](06-hoisting-tdz.js) → [`Respuesta`](06-hoisting-tdz-answer.md)

**Conceptos**: Hoisting, TDZ, var vs let/const, function declarations vs expressions

---

### 07. Generators e Iterators

Funciones pausables y protocolo iterator.

- **Ejercicio**: [`07-generators-iterators.js`](07-generators-iterators.js) → [`Respuesta`](07-generators-iterators-answer.md)

**Conceptos**: Generators, yield, comunicación bidireccional, base de async/await

---

## Cómo usar

1. **Lee el ejercicio** (archivo `.js`)
2. **Piensa en la respuesta** antes de ejecutar
3. **Ejecuta el código** en Node.js o navegador
4. **Lee la explicación** (archivo `-answer.md`)
5. **Experimenta** modificando el código

## Nivel

Estos ejercicios son para **desarrolladores con experiencia** que quieren entender cómo funciona JavaScript por dentro, no solo su sintaxis.

## Temas cubiertos

- ✅ Event Loop y asincronía
- ✅ Scope léxico y closures
- ✅ Context (`this`)
- ✅ Garbage Collection y memoria
- ✅ Prototype chain y herencia
- ✅ Hoisting y TDZ
- ✅ Generators e iterators

---

**🎯 Objetivo**: Construir un modelo mental preciso para escribir mejor código y debuggear problemas reales.
