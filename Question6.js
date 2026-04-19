const myProfile = {
  name: "AteniolaTaye",
  age: 35,
  country: "Nigeria",
  hobby: "coding"
};

function displayProfile(person) {
  console.log(`${person.name} is ${person.age} years old, lives in ${person.country}, and enjoys ${person.hobby}.`);
}

// Test the function
displayProfile(myProfile);