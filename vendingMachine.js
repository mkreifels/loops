//Molly Kreifels 11/4/2025

for (let i= 1; i <= 5; i++) {
    console.log("Snack #" + i + " given to customer.");
}

// This loop executes 5 times.

prompt("How many snacks would you like?");
let snackCount = prompt("How many snacks would you like?");
    if(snackCount == null){
        console.log("No snacks requested.")
    }

for (let i = 1; snackCount <= 5; snackCount++) {
    if (snackCount === null) {
        console.log("Snack selection canceled.  Exiting.");
        break; //stop the loop immediately
    }
}

for (let i = 1; i <= snackCount; i++) {
    let snack = prompt("Enter snack name for snack #" + i + ":");
    if (snack === null) {
        console.log("Snack selection canceled. Exiting.");
        break; // stop the loop immediately
    }

    console.log("Snack #" + i + ": " + snack + " given to customer.");
    if (i % 3 === 0) {
        console.log("You got a bonus snack!");
    }
}
