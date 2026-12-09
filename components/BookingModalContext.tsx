"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import BookingModal from "@/components/BookingModal";

export interface BookingModalOptions {
  doctorId?: string;
  serviceTitle?: string;
}

interface BookingModalContextValue {
  isOpen: boolean;
  openBookingModal: (options?: BookingModalOptions) => void;
  closeBookingModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialOptions, setInitialOptions] = useState<BookingModalOptions>({});
  const [sessionKey, setSessionKey] = useState(0);

  const openBookingModal = useCallback((options?: BookingModalOptions) => {
    setInitialOptions(options ?? {});
    setSessionKey((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      openBookingModal,
      closeBookingModal,
    }),
    [isOpen, openBookingModal, closeBookingModal]
  );

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      {isOpen ? (
        <BookingModal
          key={sessionKey}
          initialOptions={initialOptions}
          onClose={closeBookingModal}
        />
      ) : null}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error(
      "useBookingModal must be used within a BookingModalProvider"
    );
  }
  return ctx;
}
