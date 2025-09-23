import {LEFT, RIGHT, PIVOT } from './constants.js';

export class ChoiceProcess {
    
    constructor(choices) {
        this.initRanking = choices;
        this.pivIdx = this.randIndex(this.initRanking.length)
        this.initPivot = this.initRanking[this.pivIdx]
        this.remainingChoices = this.initRanking.filter((element, index)=>{
            return index !== this.pivIdx;
        })

        this.rightPointer = 0;
        this.leftPointer = this.remainingChoices.length - 1;

        this.choicePair = {
            left: {
                identity: 0,
                index: this.leftPointer,
                title: this.remainingChoices[this.leftPointer],
            },
            right: {
                identity: 2,
                index: this.pivIdx,
                title: this.initPivot,
                
            }
        }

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