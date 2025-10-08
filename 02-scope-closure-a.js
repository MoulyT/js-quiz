// ¿Qué imprime? (Versión A)

function createModule() {
  let counter = 0;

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
