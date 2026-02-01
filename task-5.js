// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd
function odd_even(numbers)  {
   

        if (numbers % 2 === 0) {
         return 'even';
        }
        else{
            return 'odd';
        }

    }
    
let numbers = 10
const result = odd_even(numbers)
console.log(result);
