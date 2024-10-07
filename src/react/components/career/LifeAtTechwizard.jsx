import React from 'react';
import Title from '../../components/common/Title'; // Adjust the import path as necessary

const LifeAtTechwizard = ({ lifeAtTechWizardData }) => {
  return (
    <section id="life-at-alpineprohealth" className="py-20 border-b border-solid border-gray-200">
      <div className="container">
        <Title
          title="At Alpine Pro Health, we are collaboration-enabling each employee toward mutual success in healthcare innovation."
          subTitle="Life at Alpine Pro Health"
          primary={true}
        />

        {/* LIFE AT TECHWIZARD */}
        <div>
          <ul className="grid md:grid-cols-3 sm:grid-cols-2 gap-x-8 gap-y-12">
            {lifeAtTechWizardData?.map((item) => (
              <li key={item?.id} className="flex flex-col">
                <div>
                  {/* IMAGE */}
                  <img
                    src={item.image}
                    alt={item.title}
                    width={500}
                    height={500}
                    className="w-full min-h-[300px] object-cover"
                  />
                </div>
                {/* CONTENTS */}
                <h3 className="text-2xl my-3 font-medium">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default LifeAtTechwizard;
