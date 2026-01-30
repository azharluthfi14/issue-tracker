export type User = {
  id: number;
  name: string;
  role: "manager" | "engineer";
};

export type AuthState = {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  _hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
};
