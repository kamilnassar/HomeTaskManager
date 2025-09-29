// --- Element Selection ---
const morningBtn = document.getElementById('morningShift');
const eveningBtn = document.getElementById('eveningShift');
const nightBtn = document.getElementById('nightShift');
const kamilBtn = document.getElementById('Kamil');
const bisharaBtn = document.getElementById('Bishara');
const luaiBtn = document.getElementById('Luai');
const printBtn = document.getElementById('printButton');

// --- State Variables ---
let currentCellId = null; // The ID of the currently selected cell (e.g., 1, 2, 3...)
let currentRowStart = null; // The starting ID of the current row (1, 8, or 15)
let currentRowEnd = null; // The ending ID of the current row (7, 14, or 21)

// --- Functions ---

// Removes highlight from the previously selected cell
const deselectPreviousCell = () => {
    const allCells = document.querySelectorAll('td');
    allCells.forEach(cell => cell.classList.remove('selected'));
};

// Highlights the current cell
const selectCurrentCell = () => {
    deselectPreviousCell(); // Ensure only one cell is selected at a time
    if (currentCellId) {
        const cellElement = document.getElementById(currentCellId);
        if (cellElement) {
            cellElement.classList.add('selected');
        }
    }
};

// Sets the starting cell for a given task row
const startRowSelection = (start, end) => {
    currentRowStart = start;
    currentRowEnd = end;
    currentCellId = start;
    selectCurrentCell();
};

// Assigns an employee to the selected cell and moves to the next one
const assignEmployee = (name, className) => {
    if (currentCellId) {
        const cellElement = document.getElementById(currentCellId);
        
        // Assign name and class
        cellElement.innerText = name;
        cellElement.classList.remove('cell-kamil', 'cell-bishara', 'cell-luai'); // Clear previous
        cellElement.classList.add(className);
        
        // Move to the next cell
        if (currentCellId < currentRowEnd) {
            currentCellId++;
            selectCurrentCell();
        } else {
            // End of the row
            deselectPreviousCell();
            currentCellId = null;
            alert('This row is complete!');
        }
    } else {
        alert('Please select a task row first!');
    }
};

// --- Event Listeners ---

// Task Row Selection
morningBtn.addEventListener('click', () => startRowSelection(1, 7));
eveningBtn.addEventListener('click', () => startRowSelection(8, 14));
nightBtn.addEventListener('click', () => startRowSelection(15, 21));

// Employee Assignment
kamilBtn.addEventListener('click', () => assignEmployee("Kamil", "cell-kamil"));
bisharaBtn.addEventListener('click', () => assignEmployee("Bishara", "cell-bishara"));
luaiBtn.addEventListener('click', () => assignEmployee("Luai", "cell-luai"));

// Print functionality
printBtn.addEventListener('click', () => {
    window.print();
});