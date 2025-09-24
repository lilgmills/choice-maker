export function transitionProcess(c) {
    while(c.parent && c.totallyComplete()) {
        c = c.parent;
        c.ranking = [...c.upperChoiceProcess.ranking, ...c.lowerChoiceProcess.ranking];
    }
    if(c.totallyComplete()) {
        console.log("We have finished the process. The list is sorted")
        document.getElementById('rank-table').querySelector('th').innerHTML = 'Completed Ranking';
        document.getElementById('rank-table').querySelector('th').style.color = 'green';
        return c;
    }
    if(c.partitioned) {
        console.log("Heyyyyyy something really bad is happening around here")
        if(c.upperChoiceProcess.partitioned) return c.lowerChoiceProcess
        else return c.upperChoiceProcess;
    }

    return c;
    
}