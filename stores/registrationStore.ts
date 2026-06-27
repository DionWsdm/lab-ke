import { Training } from "@/interfaces/interface";
import { create } from "zustand";

const emptyProgram = {
    id: "",
    title: "",
    price: 250000,
    startDate: new Date(),
    eventDuration: 0,
    regisStartDate: new Date(),
    regisDuration: 0,
    detailUrl: "",
}

interface RegistrationStore {
    fullName: string;
    university: string;
    faculty: string;
    major: string,
    email: string;
    phoneNumber: string,

    program: Training;

    ktm: File | null;
    paymentProof: File | null;

    setFullName: (value: string) => void;
    setUniversity: (value: string) => void;
    setFaculty: (value: string) => void;
    setMajor: (value: string) => void;
    setPhoneNumber: (value: string) => void;
    setProgram: (value: Training) => void;
    setEmail: (value: string) => void;

    setKtm: (file: File | null) => void;
    setPaymentProof: (file: File | null) => void;

    clear: () => void;
}

export const useRegistrationStore = create<RegistrationStore>((set) => ({
    fullName: "",
    university: "",
    faculty: "",
    email: "",
    major: "",
    phoneNumber: "",

    program: emptyProgram,

    ktm: null,
    paymentProof: null,

    setFullName: (value) =>
        set({ fullName: value }),

    setUniversity: (value) =>
        set({ university: value }),

    setFaculty: (value) =>
        set({ faculty: value }),
    
    setMajor: (value) =>
        set({ major: value }),

    setPhoneNumber: (value) =>
        set({ phoneNumber: value }),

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
            faculty: "",
            program: emptyProgram,

            ktm: null,
            paymentProof: null,
        }),
}));