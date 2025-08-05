// const address = 'northbadda';
// const part =address.slice(0, 5);
// console.log(part);  // north
// const sentence = 'I am a good human hard working man';
// console.log(sentence.split()); //[ 'I am a good human hard working man' ]
// console.log(sentence.split('')); // 
// [
//   'I', ' ', 'a', 'm', ' ', 'a', ' ',
//   'g', 'o', 'o', 'd', ' ', 'h', 'u',
//   'm', 'a', 'n', ' ', 'h', 'a', 'r',
//   'd', ' ', 'w', 'o', 'r', 'k', 'i',
//   'n', 'g', ' ', 'm', 'a', 'n'
// ]
// console.log(sentence.split(' '));
// [
//   'I',       'am',
//   'a',       'good',
//   'human',   'hard',
//   'working', 'man'
// ]
// console.log(sentence.split('a')); //[ 'I ', 'm ', ' good hum', 'n h', 'rd working m', 'n' ]

// const friendsstr = 'rahim, jahim, kalim, tohim, cholim';
// const friends = friendsstr.split(',');
// console.log(friends); //[ 'rahim', ' jahim', ' kalim', ' tohim', ' cholim' ]
const realfriends = [ 'rahim', ' jahim', ' kalim', ' tohim', ' cholim' ];
// console.log(realfriends.join()); //rahim, jahim, kalim, tohim, cholim
// console.log(realfriends.join('|')); //rahim| jahim| kalim| tohim| cholim
console.log(realfriends.join('-')); //rahim- jahim- kalim- tohim- cholim
