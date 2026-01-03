 import { ChangeEvent } from "react";

/* ====================== VALIDATORS ====================== */
export type ValidatorFn = (value: any, allValues?: any) => string | null;

export interface Validators {
  required(msg?: string): ValidatorFn;
  number(msg?: string): ValidatorFn;
  integer(msg?: string): ValidatorFn;
  positive(msg?: string): ValidatorFn;
  minLen(len: number, msg?: string): ValidatorFn;
  min(n: number, msg?: string): ValidatorFn;
  exactLen(len: number, msg?: string): ValidatorFn;
  startsWith(s: string, msg?: string): ValidatorFn;
  email(msg?: string): ValidatorFn;
  phoneBD(msg?: string): ValidatorFn;
  oneOf(list: any[], msg?: string): ValidatorFn;
  fileSize(kb: number, msg?: string): ValidatorFn;
}

export const v: Validators;

/* ====================== SMART FORM ====================== */
export interface FormValues {
  [key: string]: any;
}

export interface FormErrors {
  [key: string]: string;
}

export interface BindProps {
  name: string;
  value?: any;
  checked?: boolean;
  onChange: (e: ChangeEvent<any>) => void;
}

export interface SmartForm {
  values: FormValues;
  errors: FormErrors;

  bind(name: string): BindProps;

  submit(cb: (values: FormValues) => void, validators?: { name: string; rules: ValidatorFn[] }[]): (e: ChangeEvent<any>) => void;

  reset(): void;
  resetField(name: string): void;
  resetWith(data: FormValues): void;
  clearErrors(): void;
  setValues(values: FormValues): void;

  registerFileResetter(name: string, resetFn: () => void): void;
}

/**
 * useSmartForm hook
 */
export function useSmartForm(): SmartForm;

/* ====================== FORM COMPONENTS ====================== */
export interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  form: SmartForm;
  name: string;
  validators?: ValidatorFn[];
}

export function FormInput(props: FormInputProps): JSX.Element;

export interface FormFileInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  form: SmartForm;
  name: string;
  validators?: ValidatorFn[];
}

export function FormFileInput(props: FormFileInputProps): JSX.Element;

export interface FormSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange"> {
  form: SmartForm;
  name: string;
  validators?: ValidatorFn[];
  children: React.ReactNode;
}

export function FormSelect(props: FormSelectProps): JSX.Element;
