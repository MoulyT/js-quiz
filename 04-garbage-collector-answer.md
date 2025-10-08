# Garbage Collector - Respuesta

## Código

```javascript
let obj1 = { name: 'obj1' };
let obj2 = { name: 'obj2' };
let obj3 = { name: 'obj3' };

// Crear referencias circulares
obj1.next = obj2;  // obj1 apunta a obj2
obj2.next = obj1;  // obj2 apunta a obj1 (ciclo)

// obj3 tiene otra referencia
let obj4 = obj3;

// Eliminar las referencias originales
obj1 = null;
obj2 = null;
obj3 = null;

// En este punto, ¿qué objetos pueden ser recolectados?
```

## Respuesta

**A) Solo los objetos que eran obj1 y obj2**

## Explicación

### Objetos que eran obj1 y obj2 → PUEDEN ser recolectados

Aunque tienen referencias circulares entre ellos:
- `obj1 = null` elimina la referencia desde las variables
- `obj2 = null` elimina la referencia desde las variables
- Los dos objetos **siguen apuntándose entre sí** (ciclo: `obj1.next → obj2`, `obj2.next → obj1`)
- Pero **NO son alcanzables desde las raíces** (global scope, call stack)
- Los GC modernos usan **mark-and-sweep**, no conteo de referencias
- Como no hay camino desde las raíces → se recolectan ambos

### Objeto que era obj3 → NO puede ser recolectado

- Aunque `obj3 = null`, el objeto **sigue siendo alcanzable**
- `obj4` mantiene una referencia al mismo objeto
- Mientras exista una referencia desde la raíz → NO se recolecta

### Visualización:

```
ANTES de obj1 = null; obj2 = null; obj3 = null:

[ROOT/SCOPE]
    ↓
  obj1 → { name: 'obj1', next: → obj2 }
                                   ↓
  obj2 → { name: 'obj2', next: ← obj1 } (ciclo)

  obj3 → { name: 'obj3' } ← obj4
    ↓
  [ROOT/SCOPE]


DESPUÉS de obj1 = null; obj2 = null; obj3 = null:

[ROOT/SCOPE]  (obj1, obj2, obj3 ya no apuntan a nada)

  { name: 'obj1', next: → obj2 }  ← NO ALCANZABLE (se recolecta)
                           ↓
  { name: 'obj2', next: → obj1 }  ← NO ALCANZABLE (se recolecta)

  { name: 'obj3' } ← obj4
                      ↓
                  [ROOT/SCOPE]  ← ALCANZABLE (NO se recolecta)
```

---

## CÓMO FUNCIONA EL GC - Mark and Sweep

### Fase 1: MARK (Marcar)

```
1. El GC empieza desde las RAÍCES:
   - Variables globales
   - Call stack (variables locales en ejecución)
   - Closures activos

2. Sigue TODAS las referencias recursivamente:
   - Marca el objeto como "vivo"
   - Sigue sus propiedades
   - Repite con cada objeto alcanzado

3. Todo lo NO marcado es "basura"
```

### Fase 2: SWEEP (Barrer)

```
1. Recorre TODA la memoria heap
2. Libera los objetos NO marcados
3. Compacta la memoria (opcional)
```

---

## GENERATIONAL GC - Minor vs Major

Los motores modernos (V8, SpiderMonkey) usan **Generational GC**:

### Premisa: "Most objects die young"

La mayoría de objetos tienen vida corta (variables temporales, resultados intermedios)

### Minor GC (Scavenge) - Rápido y frecuente

**Young Generation / Nursery:**
- Objetos recién creados van aquí
- Espacio pequeño (~1-8 MB)
- GC muy frecuente (cada pocos ms)
- Algoritmo rápido: copia los objetos vivos a otra zona
- **Pausa: ~1-10ms** (casi imperceptible)

```javascript
function processItems() {
  for (let i = 0; i < 1000; i++) {
    const temp = { id: i }; // ← Young generation
    process(temp);
    // temp muere aquí - se recolecta en Minor GC
  }
}
```

### Major GC (Mark-Sweep-Compact) - Lento e infrecuente

**Old Generation / Tenured:**
- Objetos que sobreviven varios Minor GC van aquí
- Espacio grande (~100s MB - GBs)
- GC infrecuente (cada varios segundos/minutos)
- Algoritmo completo: mark-sweep-compact
- **Pausa: ~100-500ms** (perceptible, puede causar jank)

```javascript
const cache = new Map(); // ← Sobrevive mucho → Old generation

function addToCache(key, value) {
  cache.set(key, value); // Este objeto probablemente va a Old gen
}
```

---

## COSTE EN RENDIMIENTO

### El problema de las pausas (Stop-the-World)

Durante el GC, **TODO** el JavaScript se pausa:
- No se ejecuta código
- UI se congela
- Requests se retrasan

### Impact en aplicaciones reales:

**Minor GC (Young):**
- ✅ Pausa corta: 1-10ms
- ✅ Usuario no lo nota
- ✅ Ocurre frecuentemente pero es barato

**Major GC (Old):**
- ❌ Pausa larga: 100-500ms
- ❌ Causa frame drops en animaciones (60fps = 16ms/frame)
- ❌ Bloquea el event loop

---

## EJEMPLO EJECUTABLE - Ver el impacto del GC

Copia y pega en la consola del navegador (abre DevTools > Performance primero):

```javascript
// Escenario 1: Muchos objetos temporales (Minor GC frecuente)
console.log('🟢 Test 1: Objetos temporales (Minor GC)');
console.time('Temporal objects');

for (let i = 0; i < 1000000; i++) {
  const temp = { id: i, data: 'x'.repeat(100) };
  // temp muere inmediatamente - Young generation
}

console.timeEnd('Temporal objects');

// Escenario 2: Objetos de larga vida (Major GC)
console.log('🔴 Test 2: Objetos de larga vida (Major GC)');
console.time('Long-lived objects');

const longLived = [];
for (let i = 0; i < 1000000; i++) {
  longLived.push({ id: i, data: 'x'.repeat(100) });
  // Estos objetos sobreviven - van a Old generation
}

console.timeEnd('Long-lived objects');

// Forzar Major GC (solo en Chrome con --expose-gc)
// if (global.gc) global.gc();

console.log('✅ Test 2 es más lento porque genera Major GC');
console.log('Abre DevTools > Performance > Memory para ver las pausas del GC');
```

### Cómo visualizar el GC:

1. Chrome DevTools > Performance
2. Click "Record"
3. Pega el código anterior
4. Stop recording
5. Busca las barras grises/amarillas = pausas del GC
6. Los picos grandes = Major GC (stop-the-world)

---

## MODELO MENTAL

**Piensa en generaciones como filtros:**

```
NEW OBJECT
    ↓
[Young Gen] ← Minor GC frecuente (rápido)
    ↓ (sobrevive 2-3 GCs)
[Old Gen] ← Major GC infrecuente (lento)
    ↓ (ya no es alcanzable)
FREED
```

**Regla de oro:**
- Objetos de vida corta → baratos (Minor GC)
- Objetos de vida larga → caros si son muchos (Major GC)
- Crea menos objetos de larga vida para mejor rendimiento
