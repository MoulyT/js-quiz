// ¿Qué objetos pueden ser recolectados por el GC?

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
// A) Solo los objetos que eran obj1 y obj2
// B) Solo el objeto que era obj3
// C) Los tres objetos
// D) Ninguno
