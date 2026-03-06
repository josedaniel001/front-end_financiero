'use client';

import { createContext, useContext, useState } from 'react';

type AlertType = 'success' | 'error';

interface Notification {
  id: number;
  message: string;
  type: AlertType;
}

const NotificationContext = createContext<{ push: (message: string, type: AlertType) => void } | null>(null);

export function NotificationProvider({ children }: { children: React.ReactNode }): JSX.Element {
  const [items, setItems] = useState<Notification[]>([]);

  const push = (message: string, type: AlertType): void => {
    const item = { id: Date.now(), message, type };
    setItems((prev) => [...prev, item]);
    setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== item.id)), 2500);
  };

  return (
    <NotificationContext.Provider value={{ push }}>
      <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 50 }}>
        {items.map((item) => (
          <div key={item.id} className={`alert alert-${item.type}`}>
            {item.message}
          </div>
        ))}
      </div>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification(): { push: (message: string, type: AlertType) => void } {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used inside NotificationProvider');
  }

  return context;
}
