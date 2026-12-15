"use client";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { ConsultationModal } from "./ConsultationModal";
const StudyContext = createContext({ openModal: (_title: string) => {} });
export const useStudy = () => useContext(StudyContext);
export function StudyProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState("");
  const closeModal = useCallback(() => setTitle(""), []);
  return (
    <StudyContext.Provider value={{ openModal: setTitle }}>
      {children}
      {title && (
        <ConsultationModal modalTitle={title} closeModal={closeModal} />
      )}
    </StudyContext.Provider>
  );
}
