import OurMisson from './OurMisson';
import Title from '../common/Title';
import { aboutUsData } from './aboutUsData';

const AboutMission = () => {
  return (
    <div className="mt-16">
      <div className="container">
        <Title
          subTitle="Our Mission and Vision"
          title="Accurate Coding and Compliance to Precision for the Optimization of Healthcare."
          primary={true}
        />

        {/* OUR MISSION AND VISSION */}
        <ul className="grid md:grid-cols-2">
          {aboutUsData?.ourMission?.map((item, i) => (
            <OurMisson key={item?.aboutId} item={item} index={i} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AboutMission;
