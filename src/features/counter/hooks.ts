import { useAtom } from 'jotai';
import { countAtom, tokenAtom, isLoggedInAtom, Token} from './atoms';

// カウンター操作用のカスタムフック
export function useCounter() {
  const [count, setCount] = useAtom(countAtom);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  return { count, increment, decrement, reset };
}

export function useAuth() {
    const [token, setToken] = useAtom(tokenAtom);
    const [isLoggedIn] = useAtom(isLoggedInAtom);
    
    const login = (newToken:Token) => {
        setToken(newToken);
    };
    
    const logout = () => {
        setToken(null);
    };
    
    return { token, isLoggedIn, login, logout };
}
