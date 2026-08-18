import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { OperatorConfig, Role } from '../types';
const operator:OperatorConfig={id:'meridian-za',brandName:'Meridian',supportedCurrencies:['ZAR'],maintenance:{enabled:false,casino:false,sports:false,payments:false,message:'Scheduled maintenance is in progress.'},theme:'dark'};
const OperatorContext=createContext(operator);const AuthContext=createContext({user:{id:'demo-player',name:'Amina Mokoena',roles:['PLAYER'] as Role[],kycStatus:'PENDING'},authenticated:true});
const ThemeContext=createContext({theme:'dark',toggle:()=>undefined});
export function AppProviders({children}:{children:ReactNode}){const [theme,setTheme]=useState<'light'|'dark'>('dark');const themeValue=useMemo(()=>({theme,toggle:()=>setTheme(t=>t==='dark'?'light':'dark')}),[theme]);return <ThemeContext.Provider value={themeValue}><OperatorContext.Provider value={{...operator,theme}}><AuthContext.Provider value={{user:{id:'demo-player',name:'Amina Mokoena',roles:['PLAYER'],kycStatus:'PENDING'},authenticated:true}}><div data-theme={theme}>{children}</div></AuthContext.Provider></OperatorContext.Provider></ThemeContext.Provider>}
export const useOperator=()=>useContext(OperatorContext);export const useAuth=()=>useContext(AuthContext);export const useTheme=()=>useContext(ThemeContext);
