const passwordOutput = document.getElementById("generator-output");

const copyButton = document.getElementById("copy");
//copy logic
copyButton.addEventListener("click", () => {
  passwordOutput.select();
  passwordOutput.setSelectionRange(0, 99999); // For mobile devices
  navigator.clipboard.writeText(passwordOutput.value);
});
// cryptography random array
let lowerCaseLetters = [..."abcdefghijklmnopqrstuvwxyz"];
let upperCaseLetters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
let numbers = [..."0123456789"];
let symbols = [..."!@#$%^&*()-_=+[]{};:,.?/"];

// Random whole number from 0 to max - 1
function randomIndex(max) {
  return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

// Fisher-Yates shuffle: swap each item with a random one at or before it
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function getRandomCharacters(length, include) {
  const sets = [];
  if (include.lowercase) sets.push(lowerCaseLetters);
  if (include.uppercase) sets.push(upperCaseLetters);
  if (include.numbers) sets.push(numbers);
  if (include.symbols) sets.push(symbols);
  if (sets.length === 0) return [];

  // One character from each selected type
  const result = sets.map((set) => set[randomIndex(set.length)]);

  // Fill the rest from all selected types combined
  const allCharacters = sets.flat();
  while (result.length < length) {
    result.push(allCharacters[randomIndex(allCharacters.length)]);
  }

  return shuffle(result);
}

//slider length number
const lengthSlider = document.getElementById("char-selector");
const lengthNumber = document.getElementById("char-length");

function updateLengthNumber() {
  lengthNumber.textContent = lengthSlider.value;
}

lengthSlider.addEventListener("input", updateLengthNumber);
updateLengthNumber(); // some browsers keep the old slider position on reload

//generate
const generateButton = document.getElementById("generate");
generateButton.addEventListener("click", () => {
  //include selection
  const selection = {
    lowercase: document.getElementById("lowercase").checked,
    uppercase: document.getElementById("uppercase").checked,
    numbers: document.getElementById("numbers").checked,
    symbols: document.getElementById("symbols").checked,
  };

  //length
  const passwordLength = Number(lengthSlider.value);

  passwordOutput.value = getRandomCharacters(passwordLength, selection).join(
    "",
  );
});

console.log(passwordOutput.value);
