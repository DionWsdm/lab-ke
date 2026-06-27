import { create } from "zustand";

interface RegistrationStore {
    fullName: string;
    university: string;
    department: string;
    email: string;
    program: string;

    ktm: File | null;
    paymentProof: File | null;

    setFullName: (value: string) => void;
    setUniversity: (value: string) => void;
    setDepartment: (value: string) => void;
    setProgram: (value: string) => void;
    setEmail: (value: string) => void;

    setKtm: (file: File | null) => void;
    setPaymentProof: (file: File | null) => void;

    clear: () => void;
}

export const useRegistrationStore = create<RegistrationStore>((set) => ({
    fullName: "",
    university: "",
    department: "",
    program: "",
    email: "",

    ktm: null,
    paymentProof: null,

    setFullName: (value) =>
        set({ fullName: value }),

    setUniversity: (value) =>
        set({ university: value }),

    setDepartment: (value) =>
        set({ department: value }),

    setProgram: (value) =>
        set({ program: value }),

    setEmail: (value) => 
        set({ email: value }),

    setKtm: (file) =>
        set({ ktm: file }),

    setPaymentProof: (file) =>
        set({ paymentProof: file }),

    clear: () =>
        set({
            fullName: "",
            university: "",
            department: "",
            program: "",

            ktm: null,
            paymentProof: null,
        }),
}));