// Get saved data or create an empty array
let data = JSON.parse(localStorage.getItem("expenses")) || [];

// Get HTML elements
let list = document.getElementById("list");

let balance = document.getElementById("balance");
let income = document.getElementById("income");
let expense = document.getElementById("expense");


// Save data to Local Storage
function saveData() {

    localStorage.setItem("expenses", JSON.stringify(data));

}


// Show all transactions
function showTransactions() {

    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    let searchText = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filter").value;


    data.forEach(function(item, index) {

        // Search
        if (!item.desc.toLowerCase().includes(searchText)) {
            return;
        }

        // Filter
        if (filter != "All" && item.type != filter) {
            return;
        }

        // Create list item
        let li = document.createElement("li");

        li.className = item.type.toLowerCase();

        // Create text
        let text = document.createElement("span");

        text.innerHTML =
            "<strong>" + item.desc + "</strong><br>" +
            "Rs. " + item.amount;

        li.appendChild(text);

        // Delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            data.splice(index, 1);

            saveData();

            showTransactions();

        };

        li.appendChild(deleteButton);

        list.appendChild(li);


        // Calculate totals
        if (item.type == "Income") {

            totalIncome = totalIncome + item.amount;

        } else {

            totalExpense = totalExpense + item.amount;

        }

    });


    income.textContent = "Rs. " + totalIncome;

    expense.textContent = "Rs. " + totalExpense;

    let totalBalance = totalIncome - totalExpense;

    balance.textContent = "Rs. " + totalBalance;

}


// Add transaction
document.getElementById("add").onclick = function() {

    let desc = document.getElementById("desc").value.trim();

    let amount = Number(document.getElementById("amount").value);

    let type = document.getElementById("type").value;


    if (desc == "" || amount <= 0) {

        alert("Please enter valid details.");

        return;

    }


    let newTransaction = {

        desc: desc,

        amount: amount,

        type: type

    };

    data.push(newTransaction);

    saveData();


    document.getElementById("desc").value = "";

    document.getElementById("amount").value = "";


    showTransactions();

};


// Search
document.getElementById("search").oninput = function() {

    showTransactions();

};


// Filter
document.getElementById("filter").onchange = function() {

    showTransactions();

};


// First time load
showTransactions();