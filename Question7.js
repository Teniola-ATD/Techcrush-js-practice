function formatName(firstName, lastName) {
  const cleanFirst = firstName.trim();
  const cleanLast = lastName.trim();

  return `${cleanLast.toUpperCase()}, ${cleanFirst.charAt(0).toUpperCase() + cleanFirst.slice(1).toLowerCase()}`;
}

// Test
console.log(formatName('  Ateniola  ', '  Taye  '));