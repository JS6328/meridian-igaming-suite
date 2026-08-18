import { apiRequest } from './client';import type { LedgerEntry, Wallet } from '../types';
export const getWallet=()=>apiRequest<Wallet>('/wallet');
export const getTransactions=()=>apiRequest<LedgerEntry[]>('/transactions');
export const createDeposit=(amount:number)=>apiRequest<{clientSecret:string;status:string}>('/payments/deposits',{method:'POST',body:JSON.stringify({amount,currency:'ZAR'})});
export const createWithdrawal=(payload:{amount:number;bank:string;accountHolder:string;accountNumber:string;branchCode:string;accountType:string})=>apiRequest<{status:string;reference:string}>('/wallet/withdrawals',{method:'POST',body:JSON.stringify(payload)});
