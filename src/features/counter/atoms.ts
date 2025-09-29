import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export type Token = string | null;

export const countAtom = atom(0);
export const tokenAtom = atomWithStorage<Token>("token", null);
export const isLoggedInAtom = atom((get) => Boolean(get(tokenAtom)));