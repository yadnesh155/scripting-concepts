function electricityBill(units) {
  let bill = 0;

  if (units <= 100) {
    bill = units * 4;
  } 
  else if (units <= 200) {
    bill = units * 8;
  } 
  else {
    bill = units*12;
  }

  console.log("Units Consumed:", units);
  console.log("Total Electricity Bill: ₹" + bill);
}

// Example
electricityBill(300);
