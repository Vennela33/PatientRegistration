import { createContext, useContext, useState, useCallback } from "react";

const FormContext = createContext();

const initialState = {
  personalInfo: {
    fullName: "",
    dateOfBirth: "",
    gender: "select your gender",
    bloodGroup: "select your blood group",
    phone: "",
    email: "",
    state: "select your state",
    city: "select your current city",
  },
  additionalInfo: {
    height: "",
    heightUnit:"cm",
    weight: "",
    weightUnit:"kg",
    bloodPressure: "",
    bloodSugar: "",
    physicalActivityLevel: "",
    dietaryPreference: "",
    smokingStatus: "",
    alcoholConsumption: "",
    emergencyContactRelation: "",
    emergencyContactPhone: "",
  },
  medicalHistory: {
    allergies: "",
    currentMedications: "",
    existingConditions: "",
    pastSurgeries: "",
  },
  insurance: {
    provider: "",
    policyNumber: "",
    documents: [],
  },
  healthRecords: {
    documents: [],
    notes: "",
  },
};

// 6-step flow matching the screenshot exactly
export const steps = [
  { id: "personalInfo", label: "Personal Details", path: "/", percentage: 15, time: "2-3 Minutes" },
  { id: "additionalInfo", label: "Additional Information", path: "/additionalinfo", percentage: 35, time: "2-3 Minutes" },
  { id: "medicalHistory", label: "Medical History", path: "/medicalhistory", percentage: 48, time: "2-3 Minutes" },
  { id: "insurance", label: "Insurance Information", path: "/insurance", percentage: 60, time: "2-3 Minutes" },
  { id: "healthRecords", label: "Health Records", path: "/healthrecords", percentage: 75, time: "2-3 Minutes" }, // Match 75% & 2-3 Mins
  { id: "review", label: "Review & Complete", path: "/review", percentage: 90, time: "2-3 Minutes" }, // Adjusted to 90% and 2-3 mins
];

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(initialState);
  const [currentStep, setCurrentStep] = useState(0); // Default to Step 6 (Review) for layout inspection
  const [completedSteps, setCompletedSteps] = useState({});

  const updateFormData = useCallback((section, data) => {
    setFormData((prev) => ({
      ...prev,[section]: { ...prev[section], ...data },
    }));
  }, []);

  const nextStep = useCallback(() => {

setCurrentStep((prev) => {

setCompletedSteps((old) => ({
...old,
[steps[prev].path]: true
}));

return prev + 1;

});

}, []);



  const prevStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback((step) => {

setCompletedSteps((prev) => {

const updated = { ...prev };

for (let i = 0; i < step; i++) {
updated[steps[i].path] = true;
}

return updated;

});

setCurrentStep(step);

}, []);

  const resetForm = useCallback(() => {
  setFormData(initialState);
  setCurrentStep(0);
  setCompletedSteps({});
}, []);

  const value = {
    formData,
    updateFormData,
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
    completedSteps
  };

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
}

export default FormContext;
