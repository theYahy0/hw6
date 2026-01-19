function calculateTotal(price, discountPercent) {
    const discount = price * (discountPercent / 100);
    const total = price - discount;
    return total;
  }
  
  
  const result1 = calculateTotal(1000, 10);
  const result2 = calculateTotal(2500, 20);
  const result3 = calculateTotal(500, 5);
  
  
  console.log(result1);
  console.log(result2);
  console.log(result3);
  




  