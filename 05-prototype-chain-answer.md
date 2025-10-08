# Prototype Chain - Respuesta

## Código

```javascript
const parent = {
  name: 'parent',
  greet() {
    console.log(`Hello from ${this.name}`);
  }
};

const child = {
  name: 'child'
};

Object.setPrototypeOf(child, parent);

child.greet();

child.greet = function() {
  console.log(`Hi from ${this.name}`);
};

child.greet();
parent.greet();

delete child.greet; // Eliminamos la propiedad propia de child
child.greet();
```

## Respuesta

```
Hello from child
Hi from child
Hello from parent
Hello from child
```

## Explicación

### `child.greet()` (primera vez) → "Hello from child"

- `child` NO tiene propiedad `greet`
- JavaScript busca en la cadena de prototipos → encuentra `greet` en `parent`
- **`this` sigue siendo `child`** (no el objeto donde está definido el método)

### Después de `child.greet = function() {...}` → "Hi from child"

- `child` ahora tiene su PROPIA propiedad `greet`
- La propiedad propia tiene prioridad sobre el prototipo

### `parent.greet()` → "Hello from parent"

- No se afecta por cambios en `child`

### `delete child.greet` + `child.greet()` → "Hello from child"

- Elimina la propiedad propia
- Vuelve a buscar en la cadena → encuentra el método en `parent`

---

## PARA QUÉ SIRVE LA CADENA DE PROTOTIPOS

### Compartir métodos sin duplicarlos

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Ambos arrays comparten los MISMOS métodos en memoria
arr1.map === arr2.map // true (mismo método, no copias)

// Los métodos NO están en cada array:
arr1.hasOwnProperty('map'); // false

// Están en Array.prototype:
Array.prototype.hasOwnProperty('map'); // true

// La cadena:
// arr1 → Array.prototype (map, filter, reduce...) → Object.prototype → null
```

**Sin prototipos**: 1 millón de arrays = 1 millón de copias de cada método
**Con prototipos**: 1 millón de arrays = 1 sola copia compartida

### Por eso todos los objetos tienen métodos básicos

```javascript
const obj = { name: 'test' };

obj.toString();              // Viene de Object.prototype
obj.hasOwnProperty('name');  // Viene de Object.prototype

// obj → Object.prototype → null
```

---

## SCOPE vs PROTOTYPE CHAIN (diferencia clave)

Son mecanismos **completamente diferentes**:

### Prototype Chain: Buscar PROPIEDADES

```javascript
const obj = {};
obj.toString(); // Busca "toString" en la cadena de prototipos
```

### Scope Léxico: Buscar VARIABLES (closure)

```javascript
let outer = 'test';

function myFunc() {
  console.log(outer); // Accede por CLOSURE, no por prototype
}

// outer NO es una propiedad de myFunc:
myFunc.hasOwnProperty('outer'); // false
```

### La "mochila" del closure: `[[Scopes]]`

Las funciones tienen una propiedad interna **`[[Scopes]]`** (invisible en código) que almacena las referencias a variables de su scope:

```javascript
let outer = 'closure variable';

function myFunc() {
  console.log(outer);
}

// En Chrome DevTools:
console.dir(myFunc);
// Verás: [[Scopes]]: Scopes[2]
//   0: Closure { outer: "closure variable" }
//   1: Global { ... }

// [[Scopes]] es la "mochila" que lleva las variables capturadas
// NO es accesible en código, solo visible en el debugger
```

**Diferencia crucial**:
- **Prototype chain** → para PROPIEDADES (`obj.method`)
- **`[[Scopes]]`** → para VARIABLES del closure (`outer`)

---

## MODELO MENTAL

**Lookup de propiedades (prototype chain):**

```
obj.metodo
  ↓
1. ¿obj tiene "metodo"? → SÍ → usa ese
  ↓ NO
2. ¿obj.__proto__ tiene "metodo"? → SÍ → usa ese
  ↓ NO
3. Sube hasta null → undefined
```

**Regla de `this`**: Apunta al objeto que **LLAMÓ** al método, no donde está definido.
