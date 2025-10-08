// ¿Qué imprime?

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
