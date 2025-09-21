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
        this.populateInitRankTable();
        this.waitForWinner = true;

        this.inProcessRanking = this.initRanking;
        let randIdx = this.randIndex(this.inProcessRanking.length);
        this.pivotIdx = randIdx;
        this.pivot = this.inProcessRanking[this.pivotIdx];
        this.upperSegment = [];
        this.lowerSegment = [];

        this.inProcessRanking.forEach((choice, index)=> {
            if(index < this.pivotIdx) {
                this.upperSegment.push(choice);
            }
            else {
                this.lowerSegment.push(choice);
            }
        })

        document.getElementById('left-container').querySelector('h2').innerHTML = this.pivot;

        for(let currentIndex = 0; currentIndex < this.inProcessRanking.length; currentIndex++) {
            if(currentIndex !== this.pivotIdx) {
                let currentCandidate = this.inProcessRanking[currentIndex];
                document.getElementById('right-container').querySelector('h2').innerHTML = currentCandidate;
                // while(this.waitForWinner) {
                //    console.log("whoops")
                //}
                this.waitForWinner = true;
                
            }
        }

    }

    randIndex(lengthOfList) {
        return Math.floor(Math.random()*lengthOfList)
    }

    populateInitRankTable() {
        const rankTable = document.getElementById('rank-table');
        allChoices.forEach((choice, index) => {
            const newRow = document.createElement('tr');
            const newTd = document.createElement('td');

            newTd.innerHTML = ''
            let newIndex = index + 1;
            newTd.innerHTML += newIndex;
            newTd.innerHTML += '. ';
            newTd.innerHTML += choice;
            
            newRow.appendChild(newTd);

            rankTable.appendChild(newRow);
        })

    }

}

const c = new ChoiceProcess(allChoices);


