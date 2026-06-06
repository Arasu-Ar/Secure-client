import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg overflow-hidden transition-base"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-base"
          >
            <span className="font-medium text-gray-900 pr-4">{item.question}</span>
            <HiChevronDown
              className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-smooth ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-4 md:px-5 pb-4 md:pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
