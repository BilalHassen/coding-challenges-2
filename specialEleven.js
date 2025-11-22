/*
Logic-1 -- specialEleven
We'll say a number is special if it is a multiple of 11 
or if it is one more than a multiple of 11. 
Return true if the given non-negative number is special. Use the % "mod" operator.
*/

function specialEleven(n) {
  return n % 11 === 0 ? true : n % 11 === 1 ? true : false;
}

console.log(specialEleven(22));
