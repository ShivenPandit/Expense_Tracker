# Expense Tracker

A comprehensive web application for managing personal finances built with HTML, CSS, and JavaScript. This application helps users track their income and expenses, categorize transactions, and visualize their spending patterns.

## 🚀 Features

### Core Functionality
- **Transaction Management**: Add, edit, and delete income and expense transactions
- **Categorization**: Organize transactions by predefined categories (Food, Transportation, Entertainment, etc.)
- **Real-time Calculations**: Automatic calculation of total income, expenses, and net balance
- **Data Validation**: Input validation with user-friendly error messages
- **Local Storage**: Persistent data storage using browser's localStorage

### Advanced Features
- **Filtering**: Filter transactions by category and type
- **Data Visualization**: Interactive pie chart showing expense distribution by category
- **Export/Import**: Export data to JSON file and import existing data
- **Edit Functionality**: Modify existing transactions with ease
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### User Interface
- **Modern Design**: Clean, intuitive interface with smooth animations
- **Visual Feedback**: Color-coded transaction types and interactive elements
- **Accessibility**: Keyboard navigation and screen reader friendly
- **Progressive Enhancement**: Works without JavaScript for basic functionality


## 🛠️ Technologies Used

- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with Flexbox, Grid, and CSS animations
- **JavaScript (ES6+)**: Modern JavaScript features including classes, modules, and async/await
- **Chart.js**: Interactive charts for data visualization
- **Font Awesome**: Icons for enhanced user interface
- **Local Storage API**: Client-side data persistence

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser
- JavaScript enabled

## 🚀 Installation & Setup

1. **Clone or Download**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   # OR download the ZIP file and extract
   ```

2. **Open the Application**
   - Navigate to the project directory
   - Open `index.html` in your web browser
   - Or use a local server for development:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     ```

3. **Start Using**
   - The application will load with sample interface
   - Begin adding your transactions immediately
   - Data is automatically saved to your browser's local storage

## 📖 How to Use

### Adding Transactions

1. **Select Transaction Type**: Choose between "Income" or "Expense"
2. **Fill Details**:
   - **Date**: Select the transaction date
   - **Description**: Enter a meaningful description
   - **Amount**: Input the transaction amount
   - **Category**: Choose from predefined categories
3. **Submit**: Click "Add Transaction" to save

### Managing Transactions

- **Edit**: Click the "Edit" button next to any transaction to modify it
- **Delete**: Click the "Delete" button to remove a transaction
- **Filter**: Use the filter dropdowns to view specific types or categories

### Data Management

- **Export**: Click "Export Data" to download your transactions as a JSON file
- **Import**: Click "Import Data" to upload a previously exported file
- **Clear All**: Use "Clear All" to reset all data (with confirmation)

### Viewing Insights

- **Summary Cards**: View total income, expenses, and net balance at the top
- **Pie Chart**: Visualize expense distribution by category
- **Transaction History**: Review all transactions in chronological order

## 🏗️ Project Structure

```
expense-tracker/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet with responsive design
├── script.js           # JavaScript application logic
├── README.md           # This file
└── Documentation.md    # Technical documentation
```

#### Key Methods

```javascript
// Add new transaction
addTransaction(data)

// Update existing transaction
updateTransaction(id, data)

// Delete transaction
deleteTransaction(id)

// Update UI displays
updateDisplay()

// Handle form submission
handleFormSubmit()

// Export/Import functionality
exportData()
importData(file)
```
---

**Made with ❤️ for better financial management**
