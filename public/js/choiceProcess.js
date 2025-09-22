export class ChoiceProcess {
    constructor(choices) {
        this.initRanking = choices;
        this.pivIdx = this.randIndex(this.initRanking.length)
        this.initPivot = this.initRanking[this.pivIdx]
        this.remainingChoices = this.initRanking.filter((element, index)=>{
            return index !== this.pivIdx;
        })

        this.leftPointer = 0;
        this.rightPointer = this.remainingChoices.length - 1;

        this.choicePair = {
            left: {
                index: this.pivIdx,
                title: this.initPivot,
            },
            right: {
                index: this.choiceIndex,
                title: this.remainingChoices[this.choiceIndex],
            }
        }

    }

    randIndex(lengthOfList) {
        return Math.floor(Math.random()*lengthOfList)
    }

    continue() {
        return this.choiceIndex + 1 < this.stopIndex;
    }

    next() {
        this.choiceIndex += 1;
        this.choicePair.right.index = this.choiceIndex;
        this.choicePair.right.title = this.remainingChoices[this.choiceIndex];


    }

}