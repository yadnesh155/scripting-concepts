let levels = 5;

for (let i = 1; i <= levels; i++) {
  let line = "";

  // spaces
  for (let s = 1; s <= levels - i; s++) {
    line += " ";
  }

  // stars
  for (let j = 1; j <= i; j++) {
    line += "* ";
  }

  console.log(line);
}
