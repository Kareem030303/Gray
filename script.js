
const title = document.getElementById("title");
const story = document.getElementById("story");
const choices = document.getElementById("choices");

function choose(choice) {
  if (choice === "answer") {
    title.textContent = "Three little dots.";
    story.textContent =
      "You reply: Who is this? A message arrives: Someone who knew your brother.";
    choices.innerHTML = `
      <button onclick="choose('station')">Go to the old station ↗</button>
      <button onclick="choose('ask')">Ask about your brother ↗</button>
    `;
  }

  else if (choice === "ignore") {
    title.textContent = "The quiet way home.";
    story.textContent =
      "You put your phone away. Suddenly, another message appears: Please. You deserve to know the truth.";
    choices.innerHTML = `
      <button onclick="choose('ask')">Reply to the message ↗</button>
      <button onclick="choose('ending')">Keep walking ↗</button>
    `;
  }

  else if (choice === "station") {
    title.textContent = "Someone is waiting.";
    story.textContent =
      "A mysterious figure stands beneath the broken station clock. They say: I'm glad you came.";
    choices.innerHTML = `
      <button onclick="choose('ending')">Listen to them ↗</button>
      <button onclick="choose('ask')">Ask who they are ↗</button>
    `;
  }

  else if (choice === "ask") {
    title.textContent = "A name from the past.";
    story.textContent =
      "The person replies: Jordan Vale. Your brother's closest friend. Don't trust the first story you hear.";
    choices.innerHTML = `
      <button onclick="choose('station')">Find Jordan ↗</button>
      <button onclick="choose('ending')">End the conversation ↗</button>
    `;
  }

  else if (choice === "ending") {
    title.textContent = "TO BE CONTINUED...";
    story.textContent =
      "You discovered the first clue. But the truth about your brother remains a mystery. Chapter 02 is coming.";
    choices.innerHTML = `
      <button onclick="location.reload()">Play again ↗</button>
    `;
  }
}
