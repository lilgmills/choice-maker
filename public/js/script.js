import { ChoiceProcess } from './choiceProcess.js';
import { populateRankTable } from './rankTable.js';

const allChoices = [
    "Dune",
    "J.R.",
    "Capital in the Twenty-First Century",
    "Salt, Fat, Acid, Heat",
    "Sapiens",
    "A Thousand Plateaus",
    "Philosophy of Mathematics",
    "Elementary Analysis",
    "Linear Algebra and its Applications",
    "The Mushroom at the End of the World",
    "Set Theory and Metric Spaces",
    "Hyperbole and a Half",
    "Under the Dome",
    "Differential Equations",
    "House of Leaves",
    "Pioneer DDJ-200 DJ controller",
    "Akai MPD218 MIDI controller",
    "Novation Launchpad Mini",
    "Behringer TD-3 bass synthesizer",
    "Alesis V25 MIDI keyboard",
    "Behringer U-Phoria UMC22",
    "LG 25UM57 monitor",
    "XBOX wireless controller",
]

const c = new ChoiceProcess(allChoices);
populateRankTable(allChoices, c.pivIdx);

const leftOption = document.getElementById('left-container');
const rightOption = document.getElementById('right-container');

const leftHeader = leftOption.querySelector('h2');
const rightHeader = rightOption.querySelector('h2');

leftHeader.innerHTML = c.choicePair.left.title;
rightHeader.innerHTML = c.choicePair.right.title;

leftOption.addEventListener('click', ()=>{
    if(c.continue()) {
        c.next();
        leftHeader.innerHTML = c.choicePair.left.title;
        rightHeader.innerHTML = c.choicePair.right.title;
    }
});
rightOption.addEventListener('click', ()=>{
    if(c.continue()) {
        c.next();
        leftHeader.innerHTML = c.choicePair.left.title;
        rightHeader.innerHTML = c.choicePair.right.title;
    }
});





