// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers,size) {
    let sum = 0;
    for (let number of numbers){
        console.log(number);
        sum = sum + number;
        
    }

    
   
    return sum / size;
}

let numbers= [1, 2, 3, 10, 45]
const sum = make_avg(numbers, numbers.length);
console.log(sum);

