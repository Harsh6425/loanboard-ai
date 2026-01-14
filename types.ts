export interface FinancialCovenant {
  name: string;
  threshold: string;
}

export interface LoanData {
  borrower_name: string;
  lender_names: string[];
  facility_amount: string;
  interest_rate_margin: string;
  maturity_date: string;
  financial_covenants: FinancialCovenant[];
  key_definitions: Record<string, string>;
  prepayment_terms: string;
  governing_law: string;
  document_type: 'term_sheet' | 'facility_agreement';
}

export interface ExtractedField<T> {
  value: T;
  confidence: number; // 0-100
}

export interface ComparisonResult {
  termSheet: LoanData;
  facilityAgreement: LoanData;
  discrepancies: Discrepancy[];
  stats: {
    fieldsExtracted: number;
    discrepancyCount: number;
    overallConfidence: number;
  };
}

export interface Discrepancy {
  field: string;
  termSheetValue: string;
  agreementValue: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
}

export enum AppState {
  LANDING = 'LANDING',
  UPLOAD = 'UPLOAD',
  PROCESSING = 'PROCESSING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}
