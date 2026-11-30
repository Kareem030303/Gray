
const dialogues = [
  {
    speaker: "JAMES",
    text: "Hello? Who is this?"
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "James. We need to talk."
  },
  {
    speaker: "JAMES",
    text: "How do you know my name?"
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "I knew your brother."
  },
  {
    speaker: "JAMES",
    text: "Wait... What did you just say?"
  }
];

let current = 0;

function nextDialogue() {
  current++;

  if (current < dialogues.length) {
    showDialogue();
  } else {
    showChoices();
  }
}

function showDialogue() {
  document.getElementById("speaker").textContent =
    dialogues[current].speaker;

  document.getElementById("dialogueText").textContent =
    dialogues[current].text;
}

function showChoices() {
  document.getElementById("speaker").textContent = "YOUR DECISION";

  document.getElementById("dialogueText").textContent =
    "What should James do?";

  document.getElementById("controls").innerHTML = `
    <button onclick="makeChoice('meet')">
      MEET THE CALLER
    </button>

    <button onclick="makeChoice('leave')">
      HANG UP
    </button>
  `;
}

function makeChoice(choice) {
  const speaker = document.getElementById("speaker");
  const text = document.getElementById("dialogueText");
  const controls = document.getElementById("controls");

  if (choice === "meet") {
    speaker.textContent = "JAMES";
    text.textContent =
      "Fine. Tell me where to meet you.";

    document.getElementById("sceneTitle").textContent =
      "THE MEETING";
  } else {
    speaker.textContent = "UNKNOWN CALLER";
    text.textContent =
      "James, wait! You don't understand what happened.";

    document.getElementById("sceneTitle").textContent =
      "THE MISSED CONNECTION";
  }

  controls.innerHTML = `
    <button onclick="restartScene()">PLAY AGAIN ↻</button>
  `;
}

function restartScene() {
  current = 0;
  document.getElementById("sceneTitle").textContent =
    "THE UNKNOWN CALLER";

  document.getElementById("controls").innerHTML = `
    <button onclick="nextDialogue()">CONTINUE →</button>
  `;

  showDialogue();
}

showDialogue();

