import { useState } from 'react';
import Accordion from '../../components/Accordion';
import PromoBox from '../../components/PromoBox';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import Title from '../../components/common/Title';
import { faqData } from '../../components/faq/faqData';
import Loader from '../../components/common/Loader';
import useLoader from '../../hooks/useLoader';

const Faq = () => {
  const loading = useLoader(); // Custom hook to show loading
  const [openAccordion, setOpenAccordion] = useState(0);

  const toggleAccordion = (index) => {
    if (openAccordion === index) {
      setOpenAccordion(null); // Close accordion if it's already open
    } else {
      setOpenAccordion(index); // Open the selected accordion
    }
  };

  if (loading) {
    return <Loader />; // Show loader if data is still loading
  }

  return (
    <div>
      {/* Breadcrumb Component */}
      <Breadcrumb title="FAQ's" />

      <div className="py-14">
        <div className="container">
          {/* Title Component */}
          <Title subTitle="Most common question about our services" title="FAQ" primary={true} />

          {/* FAQ Accordion List */}
          <ul className="space-y-6 max-w-3xl mx-auto mb-20">
            {faqData?.map((item, i) => (
              <li key={item.id}>
                {/* Accordion Component */}
                <Accordion
                  item={item}
                  open={openAccordion === i}
                  toggle={() => toggleAccordion(i)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* PromoBox Component */}
      <PromoBox />
    </div>
  );
};

export default Faq;
