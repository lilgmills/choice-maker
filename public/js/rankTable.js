export function populateRankTable(rankedList, currPiv) {
    const rankTable = document.getElementById('rank-table');
    rankTable.replaceChildren();
    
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