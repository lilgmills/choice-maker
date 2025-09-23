import {LEFT, RIGHT, PIVOT } from './constants.js';

export class ChoiceProcess {
    
    constructor(choices) {
        this.ranking = choices;
        this.len = this.ranking.length;
        this.pivIdx = this.randIndex(this.len);
        this.initPivot = this.ranking[this.pivIdx];

        this.leftSelectionState = true;
        this.rightSelectionState = false;

        this.parent;

        this.upperRanking;
        this.lowerRanking;
        
        this.complete = this.len <= 1;

        this.rightPointer = (0 == this.pivIdx) ? 1 : 0;
        this.leftPointer = (this.len - 1 == this.pivIdx)? this.len - 2 : this.len - 1;
    }

    randIndex(lengthOfList) {
        return Math.floor(Math.random()*lengthOfList)
    }

    dL() {
        // decrement left pointer
        this.leftPointer -= 1;
        if (this.leftPointer == this.pivIdx) this.leftPointer -= 1;    
    }

    iR() {
        // increment right pointer
        this.rightPointer += 1;
        if (this.rightPointer == this.pivIdx) this.rightPointer += 1;
    }

    refreshRightScreenBox(id) {
        // update UI model for next matchup (the pointers are displayed on the right always)
    
        if(id == LEFT) {
            this.currentMatchup.right = {
                id: LEFT,
                idx: this.leftPointer,
                title: this.ranking[this.leftPointer]
            }
        }
        else if (id == RIGHT) {
            this.currentMatchup.right = {
                id: RIGHT,
                idx: this.rightPointer,
                title: this.ranking[this.rightPointer]
            }
        }
    }

    doSomething(chosen, otherOne) {
        console.log("chosen: " + this.translate(chosen.id))
        console.log("unchosen: " + this.translate(otherOne.id))
        console.log("correct order?")

        if(this.rightSelectionState) {
            console.log("We are currently in the process of selecting the right pointer");
            if(chosen.id == RIGHT) {
                console.log("The user chose the right pointer. That means it's in the right place!\nWe keep looking")
                this.iR();
                this.refreshRightScreenBox(RIGHT);

            }
            if(chosen.id == PIVOT) {
                console.log("Whoa! We found a swap")
                console.log(`Now swapping: ${this.leftPointer + 1}. ${this.ranking[this.leftPointer]} and ${this.rightPointer + 1}. ${this.ranking[this.rightPointer]}`)
                let temp = this.ranking[this.leftPointer];
                this.ranking[this.leftPointer] = this.ranking[this.rightPointer];
                this.ranking[this.rightPointer] = temp;
                console.log("We swapped and we're gonna go back to looking for a left pointer!")
                this.leftSelectionState = true;
                this.rightSelectionState = false;
                this.dL();
                this.iR();
                this.refreshRightScreenBox(LEFT);
                
            }

            if(this.leftPointer <= this.rightPointer) {
                console.log("WhoA! we finished sorting on this pivot! Our sublists are now known." +
                    "\nEverything up to, but not including the right pointer, has been matched to the 'upper ranking'" +
                    "\nEverything at the right pointer or above has been matched to the 'lower ranking'" + 
                    "\nNow we must divide the two and start a choice process on one of them")
                this.upperRanking = this.ranking.slice(0, this.rightPointer);
                this.lowerRanking = this.ranking.slice(this.rightPointer, this.len);
                console.log(this.upperRanking)
                console.log(this.lowerRanking)
                console.log([...this.upperRanking, ...this.lowerRanking]);

            }
            return;
        }

        if(this.leftSelectionState) {
            console.log("We are currently in the process of selecting the left pointer")
            if(chosen.id == PIVOT) {
                console.log("The user chose the pivot, so we keep looking")
                // By keep looking, we mean, decrement the left pointer (starts at the highest number, or lowest rank value)
                this.dL();
                this.refreshRightScreenBox(LEFT);
            }
            else if (chosen.id == LEFT) {
                console.log("OK! The user chose the left pointer. That means it needs to be swapped.")
                // Now, we compare the right pointer with the pivot, so refresh the right screen box with the right pivot
                this.refreshRightScreenBox(RIGHT);
                this.leftSelectionState = false;
                this.rightSelectionState = true;
            }
            if(this.leftPointer <= this.rightPointer) {
                console.log("WhoA! we finished sorting on this pivot! Our sublists are now known." +
                    "\nEverything up to, but not including the left pointer, has been matched to the 'upper ranking'" +
                    "\nEverything at the left pointer or above has been matched to the 'lower ranking'" + 
                    "\nNow we must divide the two and start a choice process on one of them")

                this.upperRanking = this.ranking.slice(0, this.leftPointer);
                this.lowerRanking = this.ranking.slice(this.leftPointer, this.len);
                console.log(this.upperRanking)
                console.log(this.lowerRanking)
                console.log([...this.upperRanking, ...this.lowerRanking]);

            }
            return;
        }
    }

    translate(id) {
        return ["left", "right", "pivot"][id];
    }


}