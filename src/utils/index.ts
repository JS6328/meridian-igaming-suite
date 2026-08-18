import type { MinorUnit } from '../types';
export const toMinorUnit = (amount:number): MinorUnit => Math.round(amount*100) as MinorUnit;
export const formatMoney = (amount:MinorUnit, currency='ZAR') => new Intl.NumberFormat('en-ZA',{style:'currency',currency}).format(amount/100);
