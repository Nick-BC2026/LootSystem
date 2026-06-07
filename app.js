// Declare this array outside the button click so data persists between events
let lootArray = [];

const nameInput = document.getElementById("loot-name");
const valueInput = document.getElementById("loot-value");
const addButton = document.getElementById("add-loot-btn");
const messageArea = document.getElementById("message-area");
const lootListDisplay = document.getElementById("loot-list");
const totalValueDisplay = document.getElementById("total-value");

// Pause execution until a click event triggers the function
addButton.addEventListener("click", function() {
    let name = nameInput.value.trim();
    let valueNumber = Number(valueInput.value);

    messageArea.textContent = "";

    // Check for a blank name to prevent saving empty data
    if (name === "") {
        messageArea.textContent = "Please enter a valid loot name.";
        return; 
    }

    // Ensure the value is a valid & positive number for accurate calculations
    if (valueInput.value === "" || isNaN(valueNumber) || valueNumber < 0) {
        messageArea.textContent = "Please enter a valid, non-negative number for the value.";
        return; 
    }

    // Package the valid data into an object and save it to the list
    lootArray.push({ name: name, value: valueNumber });

    nameInput.value = "";
    valueInput.value = "";
    lootListDisplay.innerHTML = "";

    // Iterate through the array to create a visible HTML list item for every piece of loot
    for (let i = 0; i < lootArray.length; i++) {
        let listItem = document.createElement("li");
        listItem.textContent = lootArray[i].name + ": " + lootArray[i].value + " gold";
        lootListDisplay.appendChild(listItem);
    }

    // Calculate the total value of all items currently in the array
    let currentTotal = 0;
    for (let i = 0; i < lootArray.length; i++) {
        currentTotal += lootArray[i].value;
    }

    totalValueDisplay.textContent = currentTotal + " gold";
});

/* DEBUGGING REFLECTION:
When I used a breakpoint and paused the code inside the button click, I saw the `lootArray` update in memory as soon as 
`.push()` executed. However, the interface did not update immediately. The webpage only updated visually after the `for` 
loops finished running and modified the HTML elements.
*/