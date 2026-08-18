import { apiRequest } from './client';import type { Game, Promotion, SportEvent } from '../types';
export const getGames=()=>apiRequest<Game[]>('/casino/games');export const getSports=()=>apiRequest<SportEvent[]>('/sports/events');export const getPromotions=()=>apiRequest<Promotion[]>('/promotions');
