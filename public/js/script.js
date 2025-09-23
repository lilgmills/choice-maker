import { ChoiceProcess } from './choiceProcess.js';
import { populateRankTable } from './rankTable.js';
import {LEFT, RIGHT, PIVOT } from './constants.js';
import { choicePair } from './choiceModel.js';
import { allChoices } from './data.js';

const c = new ChoiceProcess(allChoices);
populateRankTable(allChoices, c.pivIdx);

let choice = new choicePair({
            left_id: PIVOT,
            left_idx: c.pivIdx,
            left_val: c.initPivot
        }, {
            right_id: LEFT,
            right_idx: c.leftPointer,
            right_val: c.ranking[c.leftPointer],
        });


c.currentMatchup = choice;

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
    //event handler my beloved
    // first we want to know if we clicked on the pivot, the left pointer, or the right pointer
    let chosen = choice.left;
    let otherOne = choice.right;
    c.doSomething(chosen, otherOne);
    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx);

});
rightOption.addEventListener('click', ()=>{
    //probably the same event handler
    let chosen = choice.right;
    let otherOne = choice.left;
    c.doSomething(chosen, otherOne);
    refreshOptions();
    populateRankTable(c.ranking, c.pivIdx);
});





