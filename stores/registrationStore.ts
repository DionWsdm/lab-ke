import { Training, Program, TrainingStore } from "@/interfaces/interface";
import { number } from "zod";
import { create } from "zustand";

const emptyTraining = {
    id: "",
    title: "",
    startDate: new Date(),
    eventDuration: 0,
    regisStartDate: new Date(),
    regisEndDate: new Date(),
    detailUrl: "",
    location: "",
    priceFrom: 0,
    priceTo: 0,
    programs: []
}

const emptyProgram: Program = {
    number: 0,
    title: "",
    price: 0,
    startDate: new Date(),
    endDate: new Date(),
    groupUrl: ""
}

interface RegistrationStore {
    fullName: string;
    university: string;
    faculty: string;
    major: string,
    email: string;
    phoneNumber: string,

    training: TrainingStore;

    ktm: File | null;
    paymentProof: File | null;

    selectedProgram: Program;

    setFullName: (value: string) => void;
    setUniversity: (value: string) => void;
    setFaculty: (value: string) => void;
    setMajor: (value: string) => void;
    setPhoneNumber: (value: string) => void;
    setTraining: (value: TrainingStore) => void;
    setEmail: (value: string) => void;

    setKtm: (file: File | null) => void;
    setPaymentProof: (file: File | null) => void;

    setSelectedProgram: (program: Program) => void;

    clear: () => void;
}

export const useRegistrationStore = create<RegistrationStore>((set) => ({
    fullName: "",
    university: "",
    faculty: "",
    email: "",
    major: "",
    phoneNumber: "",
    selectedProgram: emptyProgram,

    training: emptyTraining,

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

    setTraining: (value) =>
        set({ training: value }),

    setEmail: (value) => 
        set({ email: value }),

    setKtm: (file) =>
        set({ ktm: file }),

    setPaymentProof: (file) =>
        set({ paymentProof: file }),

    setSelectedProgram: (program) => set({
        selectedProgram: program,
    }),


    clear: () =>
        set({
            fullName: "",
            university: "",
            faculty: "",
            email: "",
            major: "",
            phoneNumber: "",
            selectedProgram: emptyProgram,
            training: emptyTraining,

            ktm: null,
            paymentProof: null,
        }),
}));