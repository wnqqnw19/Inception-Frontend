"use client";

import { createContext, useState, ReactNode } from "react";

interface UserContextType {
  user: Record<string, unknown> | null;
  setUser: (user: Record<string, unknown> | null) => void;
}

export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {}, 
});

const UserProviderContext: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<Record<string, unknown> | null>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProviderContext;
