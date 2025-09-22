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



class ChoiceProcess {
    constructor(choices) {
        this.initRanking = choices;
        this.pivIdx = this.randIndex(this.initRanking.length)
        this.initPivot = this.initRanking[this.pivIdx]
        this.remainingChoices = this.initRanking.filter((element, index)=>{
            return index !== this.pivIdx;
        })

        this.choiceIndex = 0;
        this.stopIndex = this.remainingChoices.length;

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

function populateRankTable(rankedList, currPiv) {
    const rankTable = document.getElementById('rank-table');
    
    rankedList.forEach((choice, index) => {
        const newRow = document.createElement('tr');
        const newTd = document.createElement('td');

        newTd.innerHTML = ''
        let newIndex = index + 1;
        
        newTd.innerHTML += newIndex;
        newTd.innerHTML += '. ';
        newTd.innerHTML += index === currPiv ? '<strong>' + choice + '</strong>' : choice;
        
        newRow.appendChild(newTd);

        rankTable.appendChild(newRow);
    })

}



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





