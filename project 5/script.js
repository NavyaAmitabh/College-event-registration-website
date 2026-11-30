let expenses = [];
const totalBudgetInput = document.getElementById("budget");

const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const expenseCategoryInput = document.getElementById("expense-category");
const expenseList = document.getElementById("expense-list");
const totalExpensesSpan = document.getElementById("total-expenses");
const remainingBudgetSpan = document.getElementById("remaining-budget");

totalBudgetInput.addEventListener("input", updateSummary);

function addExpense(event) {
    event.preventDefault();

    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value);
    const category = expenseCategoryInput.value;

    if (!name || isNaN(amount) || amount <= 0 || !category) {
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);
    renderExpenses();
    updateSummary();

    // Reset input fields
    expenseNameInput.value = "";
    expenseAmountInput.value = "";
    expenseCategoryInput.value = "";
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    renderExpenses();
    updateSummary();
}

function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = "<li>No expenses recorded yet.</li>";
        return;
    }

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.textContent = `${exp.name} - $${exp.amount.toFixed(2)} (${exp.category}) `;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function() {
            deleteExpense(exp.id);
        };

        li.appendChild(deleteBtn);
        expenseList.appendChild(li);
    });
}

function updateSummary() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const budget = parseFloat(totalBudgetInput.value) || 0;
    const remaining = budget - total;

    totalExpensesSpan.textContent = total.toFixed(2);
    remainingBudgetSpan.textContent = remaining.toFixed(2);
}

// Initial render
renderExpenses();
updateSummary();