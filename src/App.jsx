
import React, { useMemo, useState } from 'react';
import './styles.css';
import { calculateEMI, formatINR } from './emi.js';

const initialValues = {
  amount: '10000',
  rate: '10',
  tenure: '10',
};

function Field({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 'any',
  suffix,
  hint,
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <div className="input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={`${id}-hint`}
        />

        {suffix && <span className="suffix">{suffix}</span>}
      </div>

      <small id={`${id}-hint`}>{hint}</small>
    </div>
  );
}

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(false);

  const parsed = {
    amount: values.amount.trim() === '' ? NaN : Number(values.amount),
    rate: values.rate.trim() === '' ? NaN : Number(values.rate),
    tenure: values.tenure.trim() === '' ? NaN : Number(values.tenure),
  };

  const errors = {
    amount:
      !Number.isFinite(parsed.amount) || parsed.amount <= 0
        ? 'Enter a loan amount greater than zero.'
        : '',

    rate:
      !Number.isFinite(parsed.rate) ||
      parsed.rate < 0 ||
      parsed.rate > 100
        ? 'Enter an annual rate between 0% and 100%.'
        : '',

    tenure:
      !Number.isInteger(parsed.tenure) ||
      parsed.tenure < 1 ||
      parsed.tenure > 600
        ? 'Enter a whole number of months (1–600).'
        : '',
  };

  const isValid = Object.values(errors).every((error) => !error);

  const result = useMemo(() => {
    if (!isValid) return null;

    return calculateEMI(
      parsed.amount,
      parsed.rate,
      parsed.tenure
    );
  }, [isValid, parsed.amount, parsed.rate, parsed.tenure]);

  function update(field, value) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function reset() {
    setValues({
      amount: '',
      rate: '',
      tenure: '',
    });

    setTouched(true);
  }

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">

        <div className="eyebrow">
          PERSONAL FINANCE TOOL
        </div>

        <header>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Plan your monthly payments before you borrow.</p>
        </header>

        <div className="content">

          <section className="form-panel" aria-label="Loan details">

            <Field
              id="amount"
              label="Loan amount"
              value={values.amount}
              onChange={(v) => update('amount', v)}
              min="1"
              suffix="₹"
              hint="Enter the amount you plan to borrow."
            />

            {touched && errors.amount && (
              <p className="error">{errors.amount}</p>
            )}

            <Field
              id="rate"
              label="Annual interest rate"
              value={values.rate}
              onChange={(v) => update('rate', v)}
              min="0"
              max="100"
              suffix="%"
              hint="Use the annual interest rate offered by the lender."
            />

            {touched && errors.rate && (
              <p className="error">{errors.rate}</p>
            )}

            <Field
              id="tenure"
              label="Loan tenure"
              value={values.tenure}
              onChange={(v) => update('tenure', v)}
              min="1"
              max="600"
              step="1"
              suffix="Months"
              hint="Enter the repayment period in months."
            />

            {touched && errors.tenure && (
              <p className="error">{errors.tenure}</p>
            )}

            <div className="actions">
              <button
                className="primary"
                type="button"
                onClick={() => setTouched(true)}
              >
                Calculate EMI
              </button>

              <button
                className="secondary"
                type="button"
                onClick={reset}
              >
                Clear
              </button>
            </div>

          </section>

          <section
            className="result-panel"
            aria-live="polite"
            aria-label="EMI results"
          >
            <div className="result-label">
              YOUR MONTHLY EMI
            </div>

            <div className="emi-value">
              {result ? formatINR(result.emi) : '—'}
            </div>

            {!isValid && (
              <p className="result-note">
                Enter valid loan details to see your estimate.
              </p>
            )}

            {result && (
              <div className="breakdown">

                <div>
                  <span>Principal amount</span>
                  <strong>{formatINR(parsed.amount)}</strong>
                </div>

                <div>
                  <span>Total interest</span>
                  <strong>{formatINR(result.totalInterest)}</strong>
                </div>

                <div className="total">
                  <span>Total repayment</span>
                  <strong>{formatINR(result.totalPayment)}</strong>
                </div>

              </div>
            )}

          </section>

        </div>

        <footer>
          <span>
            Estimate only. Actual EMI may vary by lender, fees and payment dates.
          </span>

          <span>
            Calculated using the reducing-balance method.
          </span>
        </footer>

      </section>
    </main>
  );
}
