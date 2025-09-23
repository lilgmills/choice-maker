import { ChoiceProcess } from './choiceProcess.js';
import { populateRankTable } from './rankTable.js';
import { transitionProcess } from './transitionProcess.js'
import { allChoices } from './data.js';

let c = new ChoiceProcess(allChoices);
populateRankTable(c.ranking, c.pivIdx, "Ranking in Process", "black");

const leftOption = document.getElementById('left-container');
const rightOption = document.getElementById('right-container');

const leftHeader = leftOption.querySelector('h2');
const rightHeader = rightOption.querySelector('h2');

function refreshOptions() {
    leftHeader.innerHTML = c.currentMatchup.left.title;
    rightHeader.innerHTML = c.currentMatchup.right.title;
}

refreshOptions();

leftOption.addEventListener('click', ()=>{
    if(c.totallyComplete()) {
        return;
    }
    
    let chosen = c.currentMatchup.left;
    c.doSomething(chosen);
    c = transitionProcess(c);
    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx, "Ranking in Process", "black");
});
rightOption.addEventListener('click', ()=>{
    if(c.totallyComplete()) {
        return;
    }

    let chosen = c.currentMatchup.right;
    c.doSomething(chosen);
    c = transitionProcess(c);
    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx, "Ranking in Process", "black");
});





