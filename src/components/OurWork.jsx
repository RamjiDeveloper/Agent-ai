import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import { motion } from "motion/react";

function OurWork() {
  const workData = [
    {
      id: 1,
      title: "Mobile app marketing.",
      description:
        "We turn bold ideas into powerful digital solution that connect, engage...",
      image: assets.work_mobile_app,
    },
    {
      id: 2,
      title: "Dashboard management.",
      description: "We help you execute your plan and deliver results.",
      image: assets.work_dashboard_management,
    },
    {
      id: 3,
      title: "Fitness app promotion.",
      description:
        "We help you create a marketing strategy that drives results.",
      image: assets.work_fitness_app,
    },
  ];
  return (
    <div
      id="our-work"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-30 text-gray-700 dark:text-white pt-10 pb-10 "
    >
      <Title
        title="Our latest work"
        des="From strategy to execution, we craft digital solutions that move your business forword."
      />

      <motion.div
      initial={{opacity: 0, y: 30}}
    whileInView={{opacity: 1, y: 0}}
    transition={{staggerChildren: 0.4}}
    viewport={{once: true}}
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {workData.map((work, i) => {
          return (
            <motion.div
            initial={{opacity: 0, y: 30}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 0.6, delay: i * 0.2}}
    viewport={{once: true}}
              key={i}
              className="hover:scale-102 duration-500 transition-all cursor-pointer"
            >
              <img src={work.image} className=" w-full rounded-xl" alt="" />
              <h3 className="mt-3 mb-2 text-lg font-medium">{work.title}</h3>
              <p className="text-sm opacity-60 w-5/6">{work.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default OurWork;
