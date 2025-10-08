# This Binding - Respuesta

## Código

```javascript
const obj = {
  name: 'obj',
  regular: function() {
    console.log(this.name);
  },
  arrow: () => {
    console.log(this.name);
  },
  nested: function() {
    const inner = () => console.log(this.name);
    inner();
  }
};

obj.regular();
obj.arrow();
obj.nested();

const detached = obj.regular;
detached();
```

## Respuesta

```
obj
undefined
obj
undefined
```

## Explicación

### `obj.regular()` → "obj"
- Función regular llamada como método
- `this` se determina en **tiempo de ejecución** por cómo se llama
- `obj.regular()` hace que `this` sea `obj`

### `obj.arrow()` → undefined
- Arrow function **NO tiene su propio `this`**
- Captura `this` del scope donde fue **DEFINIDA** (scope léxico)
- Fue definida en el scope global → `this` es `undefined` (en strict mode) o `window`

### `obj.nested()` → "obj"
- `nested` es función regular → `this` es `obj`
- `inner` es arrow function → captura el `this` de `nested`
- Por eso `inner()` usa el mismo `this` que `nested` (obj)

### `detached()` → undefined
- La función se ejecuta sin contexto (no hay `.` antes)
- En funciones regulares, `this` depende de **cómo se llama**, no dónde se define
- Sin contexto → `this` es `undefined` (strict mode) o `window`

---

## MODELO MENTAL

### Funciones Regulares (function):
- `this` se determina en **tiempo de ejecución**
- Depende de **CÓMO** se llama la función:
  - `obj.method()` → `this` es `obj`
  - `method()` → `this` es `undefined` (strict) o `window`
  - `method.call(x)` → `this` es `x`

### Arrow Functions (=>):
- **NO tienen su propio `this`**
- Capturan `this` del scope padre donde fueron **DEFINIDAS** (léxico)
- No se puede cambiar con `.call()`, `.apply()` o `.bind()`

### Regla de oro:
- **Regular function**: `this` = "¿quién la llamó?"
- **Arrow function**: `this` = "¿dónde fue definida?"
