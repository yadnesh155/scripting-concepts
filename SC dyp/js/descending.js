function sortDesc(a, b, c) {
  let max, mid, min;

  // find max
  if (a >= b && a >= c) max = a;
  else if (b >= a && b >= c) max = b;
  else max = c;

  // find min
  if (a <= b && a <= c) min = a;
  else if (b <= a && b <= c) min = b;
  else min = c;

  // find middle using arithmetic
  mid = a + b + c - max - min;

  console.log(max, mid, min);
}

sortDesc(12, 5, 9); 