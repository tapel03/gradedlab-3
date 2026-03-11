// count how many items were removed
let removedCount = 0;

//Background colours
function updColor() 
{
    let everything = document.getElementById("list").getElementsByTagName("li");
    for (let i = 0; i < everything.length; i++) 
        {
            if (i % 2 === 0) 
                {
                    everything[i].style.backgroundColor = "white";
                } 
            else 
                {
                    everything[i].style.backgroundColor = "yellow";
                }
    }
}
// Add button
document.getElementById("add").addEventListener("click", function() 
{
    // textbox value: 
    let input = document.getElementById("item").value;

    // Add sentence in list 
    if (input.trim() !== "") 
        {
            let little = document.createElement("li");
            little.textContent = input.trim();
            document.getElementById("list").appendChild(little);
        }
    updColor();

    // empty the txt box
    document.getElementById("item").value = "";
});

// REMOVE button
document.getElementById("remove").addEventListener("click", function() 
{
    // user input
    let input = document.getElementById("item").value.toLowerCase();

    //everything in the list 
    let everything = document.getElementById("list").getElementsByTagName("li");

    //find the  match
    for (let i = 0; i < everything.length; i++) 
        {
            if (everything[i].textContent.toLowerCase() === input) 
                {
                    //Removed item in red and bold
                    let RemovedItem = document.getElementById("removed-items");
                    let line = document.createElement("p");
                    line.textContent = everything[i].textContent;
                    line.style.color = "red";
                    line.style.fontWeight = "bold";
                    RemovedItem.appendChild(line);

                    //Remove line from the list
                    everything[i].remove();

                    // removed count in green
                    removedCount++;
                    let countupdt = document.getElementById("remove-count");
                    countupdt.textContent = "(" + removedCount + ") item(s) removed";
                    countupdt.style.color = "green";

                    // 7: Update the alternating colours
                    updColor();
                    break; 
                  }
    }

    // remove everything in the txt box
    document.getElementById("item").value = "";
});