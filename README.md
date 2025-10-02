# Mortgage Repayment Calculator

A modern, accessible, and responsive web app for calculating mortgage repayments. Built with React and Vite.

## Features

- **Instant Mortgage Calculation:**
  - Calculates monthly and total repayments for both Repayment and Interest Only mortgages.
- **Accessible Form:**
  - Full keyboard navigation, screen reader support, and live error feedback.
- **Real-Time Validation:**
  - After the first submit, errors are shown and updated as you type.
- **Responsive Design:**
  - Works great on desktop and mobile devices.
- **Clear Results:**
  - Results are shown in a dedicated section, with easy navigation back to the form.

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

## Usage

- Enter the mortgage amount, term (years), and interest rate.
- Select the mortgage type (Repayment or Interest Only).
- Click **Calculate Repayments**.
- If any field is missing or invalid, errors will be shown and focus will move to the first error.
- Results update instantly and are accessible to screen readers.

## Accessibility

- All form fields have labels and error messages are announced to assistive technology.
- The results section uses `aria-live` for dynamic updates.
- The "calculate repayments" link is keyboard accessible.
- Focus automatically moves to the first error on submit.

## License

MIT

---

_Created as a modern, accessible mortgage calculator for web users of all abilities._
