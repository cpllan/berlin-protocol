import { useState } from 'react';
import './FAQs.css';

const faqsData = [
  {
    question: 'Is Berlin Protocol safe?',
    answer: 'For best results, take two capsules daily with a glass of water. We recommend taking it in the morning to maximize the biological absorption through the day.'
  },
  {
    question: 'How Many Bottles Should I Order?',
    answer: 'Most of our customers order 6 bottles at a time, and many double their order because they want to enjoy the benefits as long as possible. It is a smart choice since those who buy the 6 bottle pack get a massive discount, free shipping, and 2 free online guides. That\'s a whole lot of value and savings, especially since once they start seeing results they will want to reorder more.'
  },
  {
    question: 'What\'s The Best Way To Take Berlin Protocol?',
    answer: 'Take 2 capsules each day with a big glass of water. You can take them any time of day, but we recommend taking them in the morning so the ingredients can work their way through your body all day long.'
  },
  {
    question: 'Is This A One Time Payment?',
    answer: 'Yes, your order today is a one-time payment with no auto-ship subscriptions or hidden charges.'
  },
  {
    question: 'How Fast Will Berlin Protocol Arrive?',
    answer: 'We ship out orders the same day they are received. If you\'re in the US you can expect the package in 5 to 7 business days. If you\'re outside the US it\'ll be longer depending on your local carriers.'
  },
  {
    question: 'What If Berlin Protocol Doesn\'t Work For Me?',
    answer: 'We offer an iron-clad 180-day money-back guarantee. If you don\'t experience dramatic results, simply contact our support team and we\'ll refund every penny, no questions asked.'
  },
  {
    question: 'What Do I Do Now?',
    answer: 'Select your chosen package below and securely enter your details on our checkout page to complete your order of Berlin Protocol today!'
  }
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faqs-section">
      <div className="faqs-container">
        <h2 className="faqs-title">
          Frequently Asked <span className="highlight">Questions</span>
        </h2>

        <div className="faqs-list">
          {faqsData.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'expanded' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <h3 className="faq-question">
                {faq.question}
              </h3>
              <p className="faq-answer">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="faq-cta-container">
          <a href="#" className="faq-cta-btn">
            Order Berlin Protocol Now
          </a>
        </div>
      </div>
    </section>
  );
}
