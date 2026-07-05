import React, { useState } from 'react';
import StepOtp from './StepOtp';
import StepPersonal from './StepPersonal';
import StepDocuments from './StepDocuments';
import StepVehicle from './StepVehicle';
import StepBank from './StepBank';
import StepPayment from './StepPayment';

export default function SignupContainer() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    // Personal details
    name: '', contactNo: '', password: '', age: '', profileImage: null, emergencyContactName: '', emergencyContactNo: '',
    // Documents
    idFront: null, idBack: null, licenseFront: null, licenseBack: null,
    // Vehicle details
    bikeName: '', bikeModel: '', bikeColor: '', regNumber: '', regYear: '', bikeDocs: null,
    // Area
    city: '', workZone: '',
    // Bank details
    accountNo: '', iban: '', accountHolder: '', bankName: '', branchName: '',
    // Payment
    paymentSlip: null
  });

  const updateFields = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepOtp formData={formData} updateFields={updateFields} onNext={nextStep} />;
      case 2: return <StepPersonal formData={formData} updateFields={updateFields} onNext={nextStep} onBack={prevStep} />;
      case 3: return <StepDocuments formData={formData} updateFields={updateFields} onNext={nextStep} onBack={prevStep} />;
      case 4: return <StepVehicle formData={formData} updateFields={updateFields} onNext={nextStep} onBack={prevStep} />;
      case 5: return <StepBank formData={formData} updateFields={updateFields} onNext={nextStep} onBack={prevStep} />;
      case 6: return <StepPayment formData={formData} updateFields={updateFields} onBack={prevStep} />;
      default: return <div>Something went wrong.</div>;
    }
  };

  const stepsLabels = ["Verification", "Personal Info", "Documents", "Vehicle Details", "Bank Info", "Security Fee"];

  return (
    <div className="space-y-6">
      {/* Visual Stepper Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center text-xs text-slate-500 font-bold mb-1.5 uppercase tracking-wider">
          <span>{stepsLabels[currentStep - 1]}</span>
          <span className="text-blue-600">Step {currentStep} of 6</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden shadow-inner border border-slate-200/50">
          <div 
            className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-500 ease-out rounded-full"
            style={{ width: `${(currentStep / 6) * 100}%` }}
          />
        </div>
      </div>

      {/* Render Current Form Step Components */}
      <div className="animate-fadeIn">
        {renderStep()}
      </div>
    </div>
  );
}