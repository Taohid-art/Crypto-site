'use client';
import { useState } from 'react';


const faqs = [
  { question: "What is Crypgo?", answer: "Crypgo is a crypto business platform and template for blockchain services and startups." },
  { question: "Is Crypgo available worldwide?", answer: "Yes, Crypgo is accessible from most countries around the world." },
  { question: "Which cryptocurrencies are supported on Crypgo?", answer: "Crypgo supports over 100+ cryptocurrencies including Bitcoin, Ethereum, and more." },
  { question: "Is my personal information secure with Crypgo?", answer: "Yes, we use industry-standard encryption and data protection practices." },
  { question: "Are there any deposit or withdrawal fees?", answer: "Fees may vary depending on the currency and transaction method used." },
  { question: "Does Crypgo offer advanced trading tools?", answer: "Yes, we provide tools for technical analysis, automated trading, and more." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0C0C0D] text-white px-6 py-20">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <p className="text-sm text-green-400 mb-2">Popular <span className="text-white">questions</span></p>
        <h2 className="text-3xl font-semibold mb-2">Learn more about Crypgo</h2>
        <p className="text-gray-400">We accept 100+ cryptocurrencies around the world</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-[#1A1A1C] rounded-lg px-6 py-4 text-left">
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left text-white font-medium text-sm"
            >
              {faq.question}
              <span className="text-green-400">
                {openIndex === index ? <FaMinus /> : <FaPlus />}
              </span>
            </button>
            {openIndex === index && (
              <p className="text-gray-400 mt-3 text-sm">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
