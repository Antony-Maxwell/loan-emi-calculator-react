# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite.

## Features

- Inputs for loan amount, annual interest rate and tenure in months.
- Input validation with clear error messages.
- Monthly EMI, total interest and total repayment breakdown.
- Handles zero-interest loans.
- Responsive layout and accessible labels/result announcements.

## Tech stack

- React
- JavaScript
- Vite
- CSS

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate / 12 / 100).
- `n` is the tenure in months.

For a 0% interest rate, EMI is `P / n`.

## Assumptions

The calculator assumes a fixed annual interest rate and equal monthly repayments. It excludes processing fees, insurance, taxes and lender-specific rounding rules, so the result is an estimate.
