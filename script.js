let data = JSON.parse(localStorage.getItem("expenses")) || [];

const list = document.getElementById("list");
const balance = document.getElementById("balance");
const incomeText = document.getElementById("income");
const expenseText = document.getElementById("expense");

const search = document.getElementById("search");
const filter = document.getElementById("filter");
const description = document.getElementById("desc");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addButton = document.getElementById("add");

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(data));
}

function render() {

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    let searchValue = search.value.toLowerCase();
    let filterValue = filter.value;

    data.forEach(function(transaction, index) {

        if (!transaction.desc.toLowerCase().includes(searchValue)) {
            return;
        }

        if (filterValue !== "All" && transaction.type !== filterValue) {
            return;
        }

        let li = document.createElement("li");
        li.className = transaction.type.toLowerCase();

        li.innerHTML = `
            <span>
                <strong>${transaction.desc}</strong><br>
                Rs. ${transaction.amount}
            </span>
        `;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            data.splice(index, 1);

            saveData();

            render();

        };

        li.appendChild(deleteButton);

        list.appendChild(li);

        if (transaction.type === "Income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    incomeText.textContent = "Rs. " + income;
    expenseText.textContent = "Rs. " + expense;
    balance.textContent = "Rs. " + (income - expense);

}

addButton.onclick = function() {

    let desc = description.value.trim();
    let money = Number(amount.value);

    if (desc === "" || money <= 0) {
        alert("Please enter valid details.");
        return;
    }

    data.push({
        desc: desc,
        amount: money,
        type: type.value
    });

    saveData();

    description.value = "";
    amount.value = "";

    render();

};

search.oninput = render;

filter.onchange = render;

render();