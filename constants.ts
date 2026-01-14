import { LoanData } from './types';

export const MOCK_TERM_SHEET: LoanData = {
  borrower_name: "Acme Industries Ltd",
  lender_names: ["Global Finance Bank", "Silverstone Capital"],
  facility_amount: "$50,000,000",
  interest_rate_margin: "SOFR + 3.50%",
  maturity_date: "December 31, 2028",
  financial_covenants: [
    { name: "Leverage Ratio", threshold: "< 4.0x" },
    { name: "Interest Coverage", threshold: "> 2.5x" }
  ],
  key_definitions: {
    "EBITDA": "Earnings before interest, tax, depreciation and amortization calculated on a rolling 12-month basis.",
    "Material Adverse Change": "Any event which has a material adverse effect on the business, assets or financial condition."
  },
  prepayment_terms: "Voluntary prepayment permitted with 5 days notice, minimum $1M.",
  governing_law: "New York Law",
  document_type: 'term_sheet'
};

export const MOCK_FACILITY_AGREEMENT: LoanData = {
  borrower_name: "Acme Industries Ltd",
  lender_names: ["Global Finance Bank", "Silverstone Capital"],
  facility_amount: "$50,000,000",
  interest_rate_margin: "SOFR + 3.25%", // Discrepancy
  maturity_date: "December 31, 2028",
  financial_covenants: [
    { name: "Leverage Ratio", threshold: "< 3.5x" }, // Discrepancy
    { name: "Interest Coverage", threshold: "> 2.5x" }
  ],
  key_definitions: {
    "EBITDA": "Earnings before interest, tax, depreciation and amortization calculated on a rolling 12-month basis.",
    "Material Adverse Change": "Any event which has a material adverse effect on the business, assets or financial condition."
  },
  prepayment_terms: "Voluntary prepayment permitted with 10 days notice, minimum $5M.", // Minor Discrepancy
  governing_law: "New York Law",
  document_type: 'facility_agreement'
};

export const STEPS = [
  "Initializing Secure Environment...",
  "OCR Scanning Documents...",
  "Gemini 2.5 Flash Processing...",
  "Extracting Key Commercial Terms...",
  "Analyzing Financial Covenants...",
  "Cross-Referencing Definitions...",
  "Calculating Confidence Scores...",
  "Finalizing Discrepancy Report..."
];
