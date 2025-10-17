const prices: (number | string)[] = [1, 3, 2, 2, 2, 'as']; // no importa el orden ni la cantidad de elementos
prices.push(1);
prices.push('1');

let user: [string, number, boolean]; // tupla: el orden y la cantidad de elementos SI importa
// user = ['nicobytes', 15];
// user = ['12', 15];

// user = [];
// user = ['nico'];
// user = ['nico', 12];
user = ['nico', 12, true];
const [username, age, isActive] = user;
console.log(username);
console.log(age);
console.log(isActive);
