export function transitionProcess(c) {
    while(c.parent && c.totallyComplete()) {
        let c = c.parent;
    }
    if(c.totallyComplete()) {
        console.log("We have finished the process. The list is sorted")
        document.getElementById('rank-table').querySelector('th').innerHTML = 'Completed Ranking';
        document.getElementById('rank-table').querySelector('th').style.color = 'green';
        return c;
    }
    if(c.complete) {
        if(c.upperChoiceProcess.complete) return c.lowerChoiceProcess
        else return c.upperChoiceProcess;
    }

    return c;
    
}