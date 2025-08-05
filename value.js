//  const person ={
//   name: 'allama',
//   age: 44,
//   profession: 'developer',
//   salary: 60000,
//   married: true,
//   'fav place': ['bandorbam', 'khagrachori']
// }
// person.salary = 100000;
// person['salary'] = 150000;
// console.log(person)
// {
//   name: 'allama',
//   age: 44,
//   profession: 'developer',
//   salary: 150000,
//   married: true,
//   'fav place': [ 'bandorbam', 'khagrachori' ]
// }
// PS C:\Projects\module-16> 
 const person ={
  name: 'allama',
  age: 44,
  profession: 'developer',
  salary: 60000,
  married: true,
  'fav place': ['bandorbam', 'khagrachori']
}
person['fav place'] = ['maldiv', 'srilonka']
person.salary = 100000;
person['salary'] = 150000;
console.log(person)
const keyName = 'profession';
console.log(person[keyName])
const propName = 'profession';
person[propName] = 'banker';
console.log(person[propName]);