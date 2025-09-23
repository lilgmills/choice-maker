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
            right_val: c.initRanking[c.leftPointer],
        });

const leftOption = document.getElementById('left-container');
const rightOption = document.getElementById('right-container');

const leftHeader = leftOption.querySelector('h2');
const rightHeader = rightOption.querySelector('h2');

leftHeader.innerHTML = choice.left.title;
rightHeader.innerHTML = choice.right.title;

leftOption.addEventListener('click', ()=>{
    //event handler my beloved
    // first we want to know if we clicked on the pivot, the left pointer, or the right pointer
    let identity = choice.left.id;
    let otherOne = choice.right.id;
    c.identify(identity);
});
rightOption.addEventListener('click', ()=>{
    //probably the same event handler
    let identity = choice.right.id;
    let otherOne = choice.left.id;
    c.identify(identity);
});





