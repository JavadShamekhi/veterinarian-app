import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

// Define your roles clearly
type UserRole = 'admin' | 'veterinarian' | 'client' | 'guest';

interface RoleContextType {
  role: UserRole;
  switchRole: (newRole: 'admin' | 'veterinarian' | 'client') => void;
  isLoading: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [role, setRole] = useState<UserRole>('guest');
  const [isLoading, setIsLoading] = useState(true);

  // 1. On load, check LocalStorage
  useEffect(() => {
    const storedRole = localStorage.getItem('app_user_role') as UserRole;
    if (storedRole) {
      setRole(storedRole);
    }
    setIsLoading(false);
  }, []);

  // 2. Function to switch roles (acts as your "Login")
  const switchRole = (newRole: UserRole) => {
    localStorage.setItem('app_user_role', newRole);
    setRole(newRole);
    // Optional: Reload page if you want to force a full re-render of layouts
    window.location.reload();
  };

  return (
    <RoleContext.Provider value={{ role, switchRole, isLoading }}>
      {children}
    </RoleContext.Provider>
  );
};

// Custom hook for easy usage
export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
