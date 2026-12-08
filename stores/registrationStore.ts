import { Program, TrainingStore } from "@/interfaces/interface";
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
    regisStartDate: new Date(),
    regisEndDate: new Date(),
    number: 0,
    title: "",
    price: 0,
    startDate: new Date(),
    endDate: new Date(),
    groupUrl: ""
}

type TrainingDraft = {
  fullName: string; university: string; faculty: string; major: string; email: string; phoneNumber: string;
  ktm: File | null; paymentProof: File | null; selectedProgram: Program;
};
const emptyDraft = (): TrainingDraft => ({ fullName: "", university: "", faculty: "", major: "", email: "", phoneNumber: "", ktm: null, paymentProof: null, selectedProgram: emptyProgram });
const snapshot = (state: TrainingDraft): TrainingDraft => ({ fullName: state.fullName, university: state.university, faculty: state.faculty, major: state.major, email: state.email, phoneNumber: state.phoneNumber, ktm: state.ktm, paymentProof: state.paymentProof, selectedProgram: state.selectedProgram });

interface RegistrationStore {
    drafts: Record<string, TrainingDraft>;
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
    drafts: {},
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

    setTraining: (training) => set((state) => {
        if (state.training.id === training.id) {
            return { training, selectedProgram: training.programs.find((program) => program.number === state.selectedProgram.number) ?? emptyProgram };
        }
        const drafts = { ...state.drafts };
        if (state.training.id) drafts[state.training.id] = snapshot(state);
        const draft = drafts[training.id] ?? emptyDraft();
        return { ...draft, training, drafts, selectedProgram: training.programs.find((program) => program.number === draft.selectedProgram.number) ?? emptyProgram };
    }),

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
            drafts: {},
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