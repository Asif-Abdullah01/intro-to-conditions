// condition ? if true : if false 

const age = 20;

age >= 18 ? console.log('Please vote') : console.log('Grow up kid');




let price = 500;
const isLeader = false;

// if(isLeader) {
//     price = 0;
// }
// else {
//     price += 100;
// }

// console.log(price)


price = isLeader ? 0 : price + 100;

console.log(price)