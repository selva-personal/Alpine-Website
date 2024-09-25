import { VscFileSubmodule } from 'react-icons/vsc';
import { GoAlert } from "react-icons/go";
import { BiGitRepoForked } from 'react-icons/bi';
import { GoGoal } from "react-icons/go";
import { GoStack } from 'react-icons/go';
import { GrPlan } from "react-icons/gr";
import { HiOutlineTruck } from 'react-icons/hi';
import { MdOutlineQuestionAnswer } from "react-icons/md";

import Reveal from '../../common/ScrollAnimation';

const Process = ({ item, index }) => {
  return (
    <Reveal from={50}>
      <li className="ml-6 group">
        {/* ICONS */}
        <span className="absolute flex items-center justify-center w-16 h-16 text-2xl bg-[rgb(206,206,206)] rounded-lg md:-left-8 left-0 border border-solid border-gray-300 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
          {(index === 0 && <GoAlert />) ||
            (index === 1 && <GoGoal />) ||
            (index === 2 && <GrPlan />) ||
            (index === 3 && <MdOutlineQuestionAnswer />)}
        </span>

        {/* TITLE */}
        <div className="group-hover:translate-x-2 transition-all duration-500">
          <h3 className="flex items-center mb-1 lg:text-2xl text-xl font-semibold text-gray-900">
            {item?.topicName}
          </h3>

          {/* DESCRIOTION */}
          <p className="mb-4 lg:text-base font-normal text-gray-500 text-justify">
            {item?.description}
          </p>
        </div>
      </li>
    </Reveal>
  );
};

export default Process;
