let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    if(title === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    const expense = {
        id: Date.now(),
        title,
        amount: Number(amount),
        category
    };

    expenses.push(expense);

    saveExpenses();

    displayExpenses(expenses);

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";


function displayExpenses(data) {

    const expenseList = document.getElementById("expenseList");
    expenseList.innerHTML = "";

    let total = 0;

    data.forEach(expense => {

        total += expense.amount;

        const li = document.createElement("li");
        li.classList.add("expense-item");

        li.innerHTML = `
            <div class="expense-info">
                <strong>${expense.title}</strong>
                <small>${expense.category}</small>
            </div>

            <div>
                ₹${expense.amount}
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
            </div>
        `;

        expenseList.appendChild(li);
    });

    document.getElementById("totalAmount").innerText = `₹${total}`;
}

function deleteExpense(id) {

    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();

    displayExpenses(expenses);
}

function filterExpenses() {

    const filter = document.getElementById("filter").value;

    if(filter === "All") {
        displayExpenses(expenses);
    }
    else {
        const filtered = expenses.filter(expense => expense.category === filter);
        displayExpenses(filtered);
    }
};