function chekNumber(num) {
    if (num > 1000) 
      return 'Данные неверны';
    
    if (num < 2) 
        return 'Не является простым числом';
      
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) 
        return `${num} - не является простым числом`;
    } 
      return `${num} - простое число`;
  }
  
  console.log(chekNumber(1001));
  console.log(chekNumber(0));
  console.log(chekNumber(1));
  console.log(chekNumber(100));
  console.log(chekNumber(7));
  