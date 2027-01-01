const montos = [20, 50, 10, 100, 35];
console.log(montos)


const ganancias = montos.map(monto => monto * 2);
console.log(ganancias);

const mayoresA30 = montos.filter(monto => monto > 30);
console.log(mayoresA30);

const sumatotal = montos.reduce((acumulador, monto) => acumulador + monto, 0);
console.log(sumatotal);

const primeroMayorA40 = montos.find(monto => monto > 40);
console.log(primeroMayorA40);