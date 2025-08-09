import React from 'react';
import { Toaster, toast } from 'react-hot-toast';

const TestToaster = () => {
  const testToast = () => {
    toast.success('Test toast is working!');
    console.log('Toast triggered');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Toaster Test</h1>
      <button 
        onClick={testToast}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Toast
      </button>
      <Toaster position="top-center" />
    </div>
  );
};

export default TestToaster;
