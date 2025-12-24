const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const searchWord = input.value.trim();

  if (searchWord === "") {
    showError("Please enter a word to search.");
    return;
  }

  fetchWordData(searchWord);
});
//FETCH WORD DATA FROM DICTIONARY API
function fetchWordData(word) {
  // Clear previous content
  errorMessage.textContent = "";
  results.innerHTML = "<p>Loading...</p>";

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then((response) => {      
      if (!response.ok) {
        throw new Error("Word not found");
      }
      return response.json();
    })
    .then((data) => {
      displayWordData(data[0]);
    })
    .catch(() => {
      showError("Sorry, we couldn't find that word. Please try another.");
      results.innerHTML = "";
    });
}

function displayWordData(data) {
  const phoneticText = data.phonetics?.find(p => p.text)?.text || "N/A";
  const audioSrc = data.phonetics?.find(p => p.audio)?.audio || "";

  const meaning = data.meanings[0];
  const definition = meaning.definitions[0].definition;
  const example = meaning.definitions[0].example || "No example available.";

  results.innerHTML = `
    <h2>${data.word}</h2>
    <p><strong>Phonetic:</strong> ${phoneticText}</p>
    <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
    <p><strong>Definition:</strong> ${definition}</p>
    <p><strong>Example:</strong> ${example}</p>
    ${
      audioSrc
        ? `<audio controls>
             <source src="${audioSrc}" type="audio/mpeg">
             Your browser does not support the audio element.
           </audio>`
        : "<p><em>No pronunciation audio available.</em></p>"
    }
  `;
}

function showError(message) {
  errorMessage.textContent = message;
}
