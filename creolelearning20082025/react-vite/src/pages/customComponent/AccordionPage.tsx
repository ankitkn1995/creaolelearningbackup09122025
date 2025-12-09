import MultipleAccordion from '@/components/customComponent/accordion/MultipleAccordion';
import SingleAccordion from '@/components/customComponent/accordion/SingleAccordion';
import React from 'react';
// import MultipleAccordion from './MultipleAccordion';
// import SingleAccordion from './SingleAccordion';

const AccordionPage = () => {
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">⚛️ Accordion Examples</h1>

      {/* Multiple Open Accordion */}
      <div className="p-4 bg-blue-50 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">📂 Multiple Panels Open</h2>
        <MultipleAccordion/>
      </div>

      {/* Single Open Accordion */}
      <div className="p-4 bg-green-50 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">📂 Only One Panel Open</h2>
        <SingleAccordion />
      </div>
    </div>
  );
};

export default AccordionPage;
