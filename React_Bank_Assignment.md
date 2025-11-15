# 🏦 Bank Account Management App

## 🎯 Goal
Build a small React.js app to manage **bank accounts** where a user can:
- Create a new account  
- Deposit and withdraw money  
- View all accounts with balances  
- Delete an account  

---

## 📋 Requirements

### 1. Features
✅ **Add Account**
- A form with fields:  
  - `Account Holder Name`  
  - `Initial Balance`
- On submit → adds a new account to the list.

✅ **View Accounts**
- Display all accounts in a table or list.  
  Each row should show:
  - Account ID (auto-generated)
  - Holder Name
  - Balance
  - Buttons: **Deposit**, **Withdraw**, **Delete**

✅ **Deposit & Withdraw**
- When clicked, prompt the user to enter an amount.  
- Update the balance accordingly.

✅ **Delete Account**
- Remove the selected account from the list.

✅ **Total Balance**
- Show total balance of all accounts at the bottom.

---

## ⚙️ Technical Requirements
- Use **React.js (no TypeScript)**  
- Use **functional components and hooks (useState, useEffect)**  
- Store data in **local state only** (no backend)  
- Optional: Save data in **localStorage** to persist after refresh  

---

## 🚀 Bonus Ideas
If you want to make it a bit more advanced:
- Add **search** by account holder name  
- Add **transaction history** for each account  
- Use **Context API** to manage global state  
