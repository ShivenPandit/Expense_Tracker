// Expense Tracker Application
class ExpenseTracker {
    constructor() {
        this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        this.editingId = null;
        this.chart = null;
        
        // Categories for different transaction types
        this.categories = {
            income: [
                'Salary', 'Freelance', 'Business', 'Investment', 'Gift', 
                'Bonus', 'Other Income'
            ],
            expense: [
                'Food', 'Transportation', 'Entertainment', 'Healthcare', 
                'Shopping', 'Bills', 'Education', 'Travel', 'Other Expense'
            ]
        };
        
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.setCurrentDate();
        this.updateCategories();
        this.updateDisplay();
        this.updateFilterOptions();
        this.initializeChart();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('transactionForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // Type change event
        document.getElementById('type').addEventListener('change', () => {
            this.updateCategories();
        });

        // Filter events
        document.getElementById('filterCategory').addEventListener('change', () => {
            this.filterTransactions();
        });

        document.getElementById('filterType').addEventListener('change', () => {
            this.filterTransactions();
        });

        // Action buttons
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importBtn').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });

        document.getElementById('importFile').addEventListener('change', (e) => {
            this.importData(e.target.files[0]);
        });

        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllData();
        });

        document.getElementById('cancelEdit').addEventListener('click', () => {
            this.cancelEdit();
        });
    }

    setCurrentDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    updateCategories() {
        const typeSelect = document.getElementById('type');
        const categorySelect = document.getElementById('category');
        const selectedType = typeSelect.value;

        // Clear existing options
        categorySelect.innerHTML = '<option value="">Select Category</option>';

        if (selectedType && this.categories[selectedType]) {
            this.categories[selectedType].forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categorySelect.appendChild(option);
            });
        }
    }

    validateForm(formData) {
        const errors = [];

        if (!formData.type) {
            errors.push('Please select a transaction type');
        }

        if (!formData.description.trim()) {
            errors.push('Please enter a description');
        }

        if (!formData.amount || formData.amount <= 0) {
            errors.push('Please enter a valid amount greater than 0');
        }

        if (!formData.category) {
            errors.push('Please select a category');
        }

        if (!formData.date) {
            errors.push('Please select a date');
        }

        return errors;
    }

    showError(message) {
        const errorDiv = document.getElementById('errorMessage');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 5000);
    }

    showSuccess(message) {
        // Create and show success message
        const errorDiv = document.getElementById('errorMessage');
        errorDiv.className = 'success-message';
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        
        setTimeout(() => {
            errorDiv.style.display = 'none';
            errorDiv.className = 'error-message';
        }, 3000);
    }

    handleFormSubmit() {
        const formData = {
            type: document.getElementById('type').value,
            date: document.getElementById('date').value,
            description: document.getElementById('description').value.trim(),
            amount: parseFloat(document.getElementById('amount').value),
            category: document.getElementById('category').value
        };

        const errors = this.validateForm(formData);

        if (errors.length > 0) {
            this.showError(errors.join(', '));
            return;
        }

        if (this.editingId) {
            this.updateTransaction(this.editingId, formData);
        } else {
            this.addTransaction(formData);
        }
    }

    addTransaction(data) {
        const transaction = {
            id: Date.now() + Math.random(),
            ...data,
            timestamp: new Date().toISOString()
        };

        this.transactions.push(transaction);
        this.saveToStorage();
        this.updateDisplay();
        this.resetForm();
        this.showSuccess(`${data.type.charAt(0).toUpperCase() + data.type.slice(1)} transaction added successfully!`);
    }

    updateTransaction(id, data) {
        const index = this.transactions.findIndex(t => t.id === id);
        if (index !== -1) {
            this.transactions[index] = {
                ...this.transactions[index],
                ...data
            };
            this.saveToStorage();
            this.updateDisplay();
            this.resetForm();
            this.cancelEdit();
            this.showSuccess('Transaction updated successfully!');
        }
    }

    editTransaction(id) {
        const transaction = this.transactions.find(t => t.id === id);
        if (transaction) {
            this.editingId = id;
            
            // Populate form
            document.getElementById('type').value = transaction.type;
            document.getElementById('date').value = transaction.date;
            document.getElementById('description').value = transaction.description;
            document.getElementById('amount').value = transaction.amount;
            
            // Update categories and set category
            this.updateCategories();
            document.getElementById('category').value = transaction.category;
            
            // Show cancel button and update form title
            document.getElementById('cancelEdit').style.display = 'block';
            document.querySelector('.form-container h2').textContent = 'Edit Transaction';
            
            // Scroll to form
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        }
    }

    cancelEdit() {
        this.editingId = null;
        this.resetForm();
        document.getElementById('cancelEdit').style.display = 'none';
        document.querySelector('.form-container h2').textContent = 'Add Transaction';
    }

    deleteTransaction(id) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            this.transactions = this.transactions.filter(t => t.id !== id);
            this.saveToStorage();
            this.updateDisplay();
            this.showSuccess('Transaction deleted successfully!');
        }
    }

    resetForm() {
        document.getElementById('transactionForm').reset();
        this.setCurrentDate();
        this.updateCategories();
        document.getElementById('errorMessage').style.display = 'none';
    }

    saveToStorage() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    }

    updateDisplay() {
        this.updateSummary();
        this.displayTransactions();
        this.updateChart();
        this.updateFilterOptions();
    }

    updateSummary() {
        const totals = this.transactions.reduce((acc, transaction) => {
            if (transaction.type === 'income') {
                acc.income += transaction.amount;
            } else {
                acc.expenses += transaction.amount;
            }
            return acc;
        }, { income: 0, expenses: 0 });

        const balance = totals.income - totals.expenses;

        document.getElementById('totalIncome').textContent = this.formatCurrency(totals.income);
        document.getElementById('totalExpenses').textContent = this.formatCurrency(totals.expenses);
        document.getElementById('netBalance').textContent = this.formatCurrency(balance);

        // Update balance color
        const balanceElement = document.getElementById('netBalance');
        const balanceCard = balanceElement.closest('.summary-card');
        
        balanceCard.classList.remove('positive-balance', 'negative-balance');
        if (balance > 0) {
            balanceCard.classList.add('positive-balance');
            balanceElement.style.color = '#28a745';
        } else if (balance < 0) {
            balanceCard.classList.add('negative-balance');
            balanceElement.style.color = '#dc3545';
        } else {
            balanceElement.style.color = '#17a2b8';
        }
    }

    displayTransactions(transactionsToShow = null) {
        const container = document.getElementById('transactionsList');
        const transactions = transactionsToShow || this.transactions;

        if (transactions.length === 0) {
            container.innerHTML = '<p class="no-transactions">No transactions found.</p>';
            return;
        }

        // Sort transactions by date (newest first)
        const sortedTransactions = [...transactions].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );

        container.innerHTML = sortedTransactions.map(transaction => 
            this.createTransactionHTML(transaction)
        ).join('');
    }

    createTransactionHTML(transaction) {
        const formattedDate = new Date(transaction.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const sign = transaction.type === 'income' ? '+' : '-';
        const amountClass = transaction.type === 'income' ? 'income' : 'expense';

        return `
            <div class="transaction-item ${transaction.type}" data-id="${transaction.id}">
                <div class="transaction-details">
                    <div class="transaction-header">
                        <span class="transaction-type ${transaction.type}">${transaction.type}</span>
                        <span class="transaction-description">${transaction.description}</span>
                    </div>
                    <div class="transaction-meta">
                        <span><i class="fas fa-calendar"></i> ${formattedDate}</span>
                        <span><i class="fas fa-tag"></i> ${transaction.category}</span>
                    </div>
                </div>
                <div class="transaction-amount ${amountClass}">
                    ${sign}${this.formatCurrency(transaction.amount)}
                </div>
                <div class="transaction-actions">
                    <button class="btn btn-info btn-sm" onclick="expenseTracker.editTransaction(${transaction.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="expenseTracker.deleteTransaction(${transaction.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }

    updateFilterOptions() {
        const categoryFilter = document.getElementById('filterCategory');
        const currentValue = categoryFilter.value;
        
        // Get unique categories from transactions
        const categories = [...new Set(this.transactions.map(t => t.category))];
        
        categoryFilter.innerHTML = '<option value="">All Categories</option>';
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
        
        // Restore previous selection
        categoryFilter.value = currentValue;
    }

    filterTransactions() {
        const categoryFilter = document.getElementById('filterCategory').value;
        const typeFilter = document.getElementById('filterType').value;

        let filteredTransactions = this.transactions;

        if (categoryFilter) {
            filteredTransactions = filteredTransactions.filter(t => t.category === categoryFilter);
        }

        if (typeFilter) {
            filteredTransactions = filteredTransactions.filter(t => t.type === typeFilter);
        }

        this.displayTransactions(filteredTransactions);
    }

    initializeChart() {
        const ctx = document.getElementById('expenseChart').getContext('2d');
        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', 
                        '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF',
                        '#4BC0C0', '#FF6384'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = this.formatCurrency(context.parsed);
                                const percentage = ((context.parsed / context.dataset.data.reduce((a, b) => a + b, 0)) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    updateChart() {
        const expenses = this.transactions.filter(t => t.type === 'expense');
        const noDataMessage = document.getElementById('noDataMessage');
        const chartCanvas = document.getElementById('expenseChart');
        
        if (expenses.length === 0) {
            chartCanvas.style.display = 'none';
            noDataMessage.style.display = 'block';
            return;
        }
        
        chartCanvas.style.display = 'block';
        noDataMessage.style.display = 'none';
        
        // Group expenses by category
        const categoryTotals = expenses.reduce((acc, expense) => {
            acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
            return acc;
        }, {});

        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);

        this.chart.data.labels = labels;
        this.chart.data.datasets[0].data = data;
        this.chart.update();
    }

    exportData() {
        const dataStr = JSON.stringify(this.transactions, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `expense-tracker-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        this.showSuccess('Data exported successfully!');
    }

    importData(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (Array.isArray(importedData)) {
                    // Validate imported data structure
                    const isValid = importedData.every(item => 
                        item.hasOwnProperty('id') &&
                        item.hasOwnProperty('type') &&
                        item.hasOwnProperty('amount') &&
                        item.hasOwnProperty('description') &&
                        item.hasOwnProperty('category') &&
                        item.hasOwnProperty('date')
                    );

                    if (isValid) {
                        if (confirm('This will replace all existing data. Are you sure?')) {
                            this.transactions = importedData;
                            this.saveToStorage();
                            this.updateDisplay();
                            this.showSuccess(`Imported ${importedData.length} transactions successfully!`);
                        }
                    } else {
                        this.showError('Invalid file format. Please select a valid expense tracker data file.');
                    }
                } else {
                    this.showError('Invalid file format. Please select a valid JSON file.');
                }
            } catch (error) {
                this.showError('Error reading file. Please select a valid JSON file.');
            }
        };
        reader.readAsText(file);
        
        // Reset file input
        document.getElementById('importFile').value = '';
    }

    clearAllData() {
        if (confirm('Are you sure you want to delete all transactions? This action cannot be undone.')) {
            this.transactions = [];
            this.saveToStorage();
            this.updateDisplay();
            this.showSuccess('All data cleared successfully!');
        }
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2
        }).format(Math.abs(amount));
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.expenseTracker = new ExpenseTracker();
});
