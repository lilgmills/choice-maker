import { ChoiceProcess } from './choiceProcess.js';
import { populateRankTable } from './rankTable.js';
import { transitionProcess } from './transitionProcess.js'
// import { allChoices } from './data.js';


// DOM elements
const setupContainer = document.getElementById('setup-container');
const appContainer = document.getElementById('app');
const startButton = document.getElementById('start-button');
const questionInput = document.getElementById('question-input');
const choicesInput = document.getElementById('choices-input');
const questionDisplay = document.getElementById('question-display');

const leftOption = document.getElementById('left-container');
const rightOption = document.getElementById('right-container');

const leftHeader = leftOption.querySelector('h2');
const rightHeader = rightOption.querySelector('h2');

let c = null;

// Setup

startButton.addEventListener('click', () => {
    const question = questionInput.value.trim();
    const rawChoices = choicesInput.value.trim();

    if(!question) {
        alert("Please enter a question.");
        return
    }
    if(!rawChoices) {
        alert("Please enter at least two choices.");
        return
    }
    const allChoices = rawChoices.split('\n').map(x => x.trim()).filter(Boolean);
    if (allChoices.length < 2) {
        alert("You have entered less than two choices to rank./nPlease enter at least two choices.")
        return
    }

    // Hide setup and show app
    setupContainer.style.display = 'none';
    appContainer.style.display = 'block';

    // Steup the custom question
    questionDisplay.textContent = question;

    startChoiceProcess(allChoices);

})

function startChoiceProcess(allChoices) {
    c = new ChoiceProcess(allChoices);
    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx, "Ranking in Process", "black");
}

function refreshOptions() {
    leftHeader.innerHTML = c.currentMatchup.left.title;
    rightHeader.innerHTML = c.currentMatchup.right.title;
}

leftOption.addEventListener('click', ()=> handleChoice("left"));
rightOption.addEventListener('click', ()=> handleChoice("right"));

function handleChoice(side) {
    if(!c || c.totallyComplete()) return;
    
    let chosen = c.currentMatchup[side];
    c.doSomething(chosen);
    c = transitionProcess(c);

    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx, "Ranking in Process", "black");

}




