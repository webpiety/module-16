// const sentence = 'I ma a web developer';

// for(const letter of sentence){
//     console.log(letter);
// }
// I
 
// m
// a

// a

// w
// e
// b

// d
// e
// v
// e
// l
// o
// p
// e
// r

// const sentence = 'I am a web developer';
// let reverse = ''

// for(const letter of sentence){
//     reverse = letter + reverse;
    
// }
// console.log(reverse); //repoleved bew a am I
const sentence = 'I am a web developer';

// for(let i = 0; i < sentence.length; i++){
//     console.log(i);
//     console.log(sentence[i]);
//  }
// 0
// I
// 1
 
// 2
// a
// 3
// m
// 4
 
// 5
// a
// 6

// 7
// w
// 8
// e
// 9
// b
// 10

// 11
// d
// 12
// e
// 13
// v
// 14
// e
// 15
// l
// 16
// o
// 17
// p
// 18
// e
// 19
// r

// let rev = '';
// for(let i = 0; i < sentence.length; i++){
//     const letter = sentence[i];
//     rev = letter + rev;
//  }
//  console.log(rev); //repoleved bew a ma I


const reversed = sentence.split('').reverse().join('');
console.log(reversed); //repoleved bew a ma I