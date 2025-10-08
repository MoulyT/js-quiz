# Hoisting y Temporal Dead Zone - Respuesta

## Código

```javascript
console.log(a);
console.log(b);
console.log(c);

var a = 1;
let b = 2;
const c = 3;

foo();
bar();

function foo() {
  console.log('foo');
}

var bar = function() {
  console.log('bar');
};
```

## Respuesta

```
undefined
ReferenceError: Cannot access 'b' before initialization
(no se ejecuta console.log(c) porque el error detiene la ejecución)

foo
TypeError: bar is not a function
```

## Explicación

### `console.log(a)` → undefined

- `var` se hace **hoisting**: la declaración sube al inicio
- Se inicializa automáticamente con `undefined`
- La asignación (`= 1`) queda en su lugar original

```javascript
// Así lo ve JavaScript internamente:
var a = undefined; // hoisting
console.log(a);    // undefined
a = 1;             // asignación
```

### `console.log(b)` → ReferenceError

- `let` también se hace hoisting, PERO...
- NO se inicializa con `undefined`
- Está en la **Temporal Dead Zone (TDZ)** hasta su declaración
- Accederla antes → ReferenceError

### `console.log(c)` → No se ejecuta

- El error anterior detiene la ejecución
- `const` tiene el mismo comportamiento que `let` (TDZ)

### `foo()` → "foo"

- Las **function declarations** se hacen hoisting COMPLETO
- La función entera sube al inicio (no solo la declaración)
- Por eso se puede llamar antes de definirla

```javascript
// Así lo ve JavaScript:
function foo() {
  console.log('foo');
}

foo(); // Funciona
```

### `bar()` → TypeError

- `bar` es una **function expression** asignada a una variable `var`
- Solo la declaración `var bar` sube (no la asignación)
- `bar` existe pero vale `undefined` en ese momento
- `undefined()` → TypeError: bar is not a function

```javascript
// Así lo ve JavaScript:
var bar = undefined; // hoisting
bar();               // TypeError: undefined no es función
bar = function() { console.log('bar'); }; // asignación después
```

---

## HOISTING - Cómo funciona

### var: Hoisting + inicialización con undefined

```javascript
console.log(x); // undefined (no error)
var x = 5;
console.log(x); // 5

// Internamente:
var x = undefined;
console.log(x);
x = 5;
console.log(x);
```

### let/const: Hoisting + TDZ (Temporal Dead Zone)

```javascript
console.log(x); // ReferenceError
let x = 5;

// Internamente:
// [TDZ empieza] - x existe pero NO se puede acceder
console.log(x); // ← Error: todavía en TDZ
let x = 5;      // ← TDZ termina aquí
```

### function declaration: Hoisting completo

```javascript
greet(); // Funciona

function greet() {
  console.log('hello');
}

// Internamente (toda la función sube):
function greet() {
  console.log('hello');
}
greet();
```

### function expression: Solo hoisting de la variable

```javascript
greet(); // TypeError

var greet = function() {
  console.log('hello');
};

// Internamente:
var greet = undefined;
greet(); // undefined() → TypeError
greet = function() { console.log('hello'); };
```

---

## TEMPORAL DEAD ZONE (TDZ)

La TDZ es el período entre:
- **Inicio del scope** (donde se hace hoisting)
- **Declaración de la variable** (let/const)

```javascript
// TDZ de x empieza aquí (inicio del scope)
console.log(x); // Error: en TDZ
console.log(x); // Error: en TDZ
let x = 5;      // TDZ de x termina aquí
console.log(x); // 5 - fuera de TDZ
```

### ¿Por qué existe la TDZ?

Para **detectar errores** antes:

```javascript
// Con var (sin TDZ):
console.log(total); // undefined (bug silencioso)
var total = price * quantity;

// Con let/const (con TDZ):
console.log(total); // ReferenceError (error claro)
let total = price * quantity;
```

### TDZ incluso en el mismo statement:

```javascript
let x = x + 1; // ReferenceError: x está en TDZ en el lado derecho
```

---

## MODELO MENTAL

**Fases de ejecución de JavaScript:**

1. **Fase de creación (Hoisting)**:
   - `var` → declaración + inicialización a `undefined`
   - `let/const` → declaración (sin inicialización, entra en TDZ)
   - `function declaration` → declaración + inicialización completa

2. **Fase de ejecución**:
   - Ejecuta el código línea por línea
   - Asigna valores

**Regla de oro**:
- `var` → hoisting con `undefined` (permisivo, puede causar bugs)
- `let/const` → hoisting con TDZ (estricto, detecta errores)
- `function` → hoisting completo (puedes usarla antes de definirla)
- `function expression` → como `var` (solo sube la variable)
