const table = document.createElement('table');
document.body.appendChild(table);
const suits = ['spades','hearts','clubs','diams'];

for(let i=0;i<7;i++){
  const tr = document.createElement('tr');
  for(let j=0;j<6;j++){
    const td = document.createElement('td');
    const s = suits[Math.floor(Math.random()*suits.length)];
    td.className = s;
    td.textContent = s==='spades'?'♠':s==='hearts'?'♥':s==='clubs'?'♣':'♦';
    tr.appendChild(td);
  }
  table.appendChild(tr);
}

function getCell(r,c){
  if(r<0 || r>=table.rows.length || c<0 || c>=table.rows[0].cells.length) return null;
  return table.rows[r].cells[c];
}

table.onclick = e => {
  const cell = e.target;
  if(cell.tagName !== 'TD') return;
  const suit = cell.className;
  const r = cell.parentElement.rowIndex;
  const c = cell.cellIndex;

  const removeCell = (row,col) => {
    const td = getCell(row,col);
    if(!td || td.className !== suit) return;

    td.remove();

    removeCell(row, col-1); 
    removeCell(row, col+1); 
    removeCell(row-1, col); 
    removeCell(row+1, col); 
  }

  removeCell(r,c);
};