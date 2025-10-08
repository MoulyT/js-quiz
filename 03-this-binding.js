// ¿Qué imprime?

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
