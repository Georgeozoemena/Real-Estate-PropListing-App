import React, { useState } from 'react';
import { Expand } from '../assets/Index';

export default function FAQs() {
    const FAQs = [
        {
            question: "Our frequently Asked Questions",
            answer: "Our answer"
        },
        {
            question: "Our frequently Asked Questions",
            answer: "Our answer"
        },
        {
            question: "Our frequently Asked Questions",
            answer: "Our answer"
        },
    ];

    // Track open/closed state for each FAQ
    const [openIndexes, setOpenIndexes] = useState([]);

    const toggleAccordion = (idx) => {
        setOpenIndexes((prev) =>
            prev.includes(idx)
                ? prev.filter((i) => i !== idx)
                : [...prev, idx]
        );
    };

    return (
        <div className="faq-container">
            <div className="headline">
                <h2>FAQs</h2>
                <p>Our frequently Asked Questions</p>
            </div>
            <div className="faq-info">
                <div className="img-box"></div>
                <div className="accordion-list">
                    {FAQs.map((faq, idx) => (
                        <div className="accordion-item" key={idx}>
                            <button className="accordion-question" onClick={() => toggleAccordion(idx)}>
                                {faq.question} 
                                <img src={ Expand } alt="" /> 
                            </button>
                            {openIndexes.includes(idx) && (
                                <div className="accordion-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            </div>
    );
}