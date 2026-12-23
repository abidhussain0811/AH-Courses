import { create } from "zustand";

export const useContactStore = create((set) => ({
  formData: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  },
  isSubmitting: false,
  submissionMessage: "",

  // Update a single form field dynamically
  updateField: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
    })),

  // Reset all input fields
  resetForm: () =>
    set({
      formData: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      },
    }),

  // Set submitting states
  setSubmitting: (status) => set({ isSubmitting: status }),
  setSubmissionMessage: (msg) => set({ submissionMessage: msg }),
}));
