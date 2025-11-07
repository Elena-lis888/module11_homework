function sum(num1){
    return function(num2){
      return num1 + num2;
    }
  }
  const resultSum = sum(12);
  const result = resultSum(2);
  console.log(result);
  