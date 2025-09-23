import {LEFT, RIGHT, PIVOT } from './constants.js';

export class ChoiceProcess {
    
    constructor(choices) {
        this.initRanking = choices;
        this.pivIdx = this.randIndex(this.initRanking.length)
        this.initPivot = this.initRanking[this.pivIdx]

        this.rightPointer = 0;
        this.leftPointer = this.initRanking.length - 1;
    }

    randIndex(lengthOfList) {
        return Math.floor(Math.random()*lengthOfList)
    }

    identify(identity) {
        if (identity === LEFT) {
            console.log("congrats, you clicked on the left pointer")
        } else if (identity === RIGHT) {
            console.log("congrats, you clicked on the right pointer")
        } else if (identity === PIVOT){
            console.log("congrats, you clicked on the pivot")
        }
    }
}