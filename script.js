// Get saved data or create an empty array
let data = JSON.parse(localStorage.getItem("expenses")) || [];

// Get HTML elements
let list = document.getElementById("list");
let balance = document.getElementById("balance");
let income = document.getElementById("income");
let expense = document.getElementById("expense");
let descInput = document.getElementById("desc");
let amountInput = document.getElementById("amount");
let typeSelect = document.getElementById("type");
let addIncomeBtn = document.getElementById("addIncome");
let addExpenseBtn = document.getElementById("addExpense");
let searchInput = document.getElementById("search");
let filterSelect = document.getElementById("filter");

// Save data to Local Storage
function saveData() {
    localStorage.setItem("expenses", JSON.stringify(data));
}

// Show all transactions
function showTransactions() {
    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    let searchText = searchInput.value.toLowerCase();
    let filter = filterSelect.value;

    data.forEach(function(item) {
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

        // Create transaction info
        let infoDiv = document.createElement("div");
        infoDiv.className = "transaction-info";

        let descText = document.createElement("strong");
        descText.textContent = item.desc;
        infoDiv.appendChild(descText);

        let amountText = document.createElement("span");
        amountText.className = "transaction-amount " + item.type.toLowerCase() + "-amount";
        amountText.textContent = "Rs. " + item.amount;
        infoDiv.appendChild(amountText);

        let typeBadge = document.createElement("span");
        typeBadge.className = "transaction-type " + item.type.toLowerCase() + "-type";
        typeBadge.textContent = item.type;
        infoDiv.appendChild(typeBadge);

        li.appendChild(infoDiv);

        // Button container
        let btnContainer = document.createElement("div");

        // Edit button
        let editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.onclick = function() {
            startEdit(item.id);
        };
        btnContainer.appendChild(editButton);

        // Delete button
        let deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteTransaction(item.id);
        };
        btnContainer.appendChild(deleteButton);

        li.appendChild(btnContainer);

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
    
    // Update balance color
    if (totalBalance < 0) {
        balance.className = "amount negative";
    } else {
        balance.className = "amount";
    }
}

// Delete transaction by ID (not index - fixes the filter/search bug)
function deleteTransaction(id) {
    data = data.filter(function(item) {
        return item.id != id;
    });
    saveData();
    showTransactions();
}

// Start editing a transaction
function startEdit(id) {
    let item = data.find(function(item) {
        return item.id == id;
    });
    if (!item) return;

    // Fill the form with existing data
    descInput.value = item.desc;
    amountInput.value = item.amount;
    typeSelect.value = item.type;

    // Change buttons to update mode
    addIncomeBtn.textContent = "Update Income";
    addExpenseBtn.textContent = "Update Expense";
    
    // Store the ID being edited
    addIncomeBtn.onclick = function() {
        updateTransaction(id, "Income");
    };
    addExpenseBtn.onclick = function() {
        updateTransaction(id, "Expense");
    };
}

// Update existing transaction
function updateTransaction(id, type) {
    let desc = descInput.value.trim();
    let amount = Number(amountInput.value);

    if (desc == "" || amount <= 0) {
        alert("Please enter valid details.");
        return;
    }

    // Find and update the transaction
    for (let i = 0; i < data.length; i++) {
        if (data[i].id == id) {
            data[i].desc = desc;
            data[i].amount = amount;
            data[i].type = type;
            break;
        }
    }

    saveData();
    resetForm();
    showTransactions();
}

// Reset form to add mode
function resetForm() {
    descInput.value = "";
    amountInput.value = "";
    typeSelect.value = "Income";
    addIncomeBtn.textContent = "+ Add Income";
    addExpenseBtn.textContent = "- Add Expense";
    addIncomeBtn.onclick = function() { addTransaction("Income"); };
    addExpenseBtn.onclick = function() { addTransaction("Expense"); };
}

// Add new transaction
function addTransaction(type) {
    let desc = descInput.value.trim();
    let amount = Number(amountInput.value);

    if (desc == "" || amount <= 0) {
        alert("Please enter valid details.");
        return;
    }

    let newTransaction = {
        id: Date.now(), // Unique ID using timestamp
        desc: desc,
        amount: amount,
        type: type
    };

    data.push(newTransaction);
    saveData();
    resetForm();
    showTransactions();
}

// Search
searchInput.oninput = function() {
    showTransactions();
};

// Filter
filterSelect.onchange = function() {
    showTransactions();
};

// Set up add buttons
addIncomeBtn.onclick = function() { addTransaction("Income"); };
addExpenseBtn.onclick = function() { addTransaction("Expense"); };

// First time load
showTransactions();