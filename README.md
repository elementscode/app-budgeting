![Budgeting: The month's spending against each category's budget, with the amount left to spend.](.github/budgeting.png)

# Budgeting

An open source personal budget for one person or household, with monthly category budgets, a transaction ledger, CSV import from the bank and rules that categorize spending. Use the personal budget as it is, or ask an AI agent such as Claude Code for each change your money habits need.

**[Run the personal budget on your machine](https://elements.dev/apps/budgeting)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Monthly budget.** Each category shows what you spent this month against what you budgeted, and what is left. Click an amount to change the budget.
- **Transactions.** Search descriptions, filter by account or month, and show only the uncategorized transactions. Choose a category for a transaction from its row.
- **Split a transaction.** Divide one transaction across several categories, such as a store trip that is part groceries and part shopping.
- **CSV import.** Upload a CSV export from your bank and map its columns once for each account. Rows already in the ledger are skipped.
- **Rules.** A rule files every transaction whose description contains its text under a category. The longest matching rule wins.
- **Reports and accounts.** See spending by category, income against spending for each month and net worth over time. Credit card balances count as money owed.

## Elements

You continue building the personal budget with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This personal budget is built with these parts of Elements:

- **Live tables.** Accounts, categories, rules, budgets and transactions change on every open page when one of them is edited.
- **Sign-in and sessions.** The sign-in page starts a session, and every page and server function reads the signed-in user's own data.
- **RPC functions.** The browser calls server functions directly, such as the function that imports a CSV file and the function that applies rules.
- **Migrations.** SQL files define the tables and the sample ledger, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
