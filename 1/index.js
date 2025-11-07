function numbersEvenOddAndZero() {
  
    const evenNumbers = numbers.filter(num => num % 2 ===0);
    const oddNumbers = numbers.filter(num => num % 2 !==0);
    console.log(evenNumbers); 
    console.log(oddNumbers); 
    console.log(evenNumbers.length);
    console.log(oddNumbers.length);
    console.log(numbers[0]);
    
    }
     const numbers = [1,5,2,14, null, 24,0];
    numbersEvenOddAndZero();
    