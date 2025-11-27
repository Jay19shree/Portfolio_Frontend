import React from "react";
import SectionTitle from "../../components/SectionTitle";
import { useSelector } from "react-redux";

function About() {
  const { portfolioData } = useSelector((state) => state.root);
  const { about } = portfolioData;

  return (
    <div>
      <SectionTitle title="About Me" />

      {/* About Section */}
      <div className="flex w-full items-start gap-10 bg-primary p-10 sm:flex-col sm:p-5 mx-32 sm:mx-5">

        {/* LEFT SIDE — PROFILE IMAGE */}
        <div className="w-1/3 sm:w-full flex justify-center">
          <img
            src={about.profileImage}
            alt="profile"
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* RIGHT SIDE — DETAILS */}
        <div className="w-2/3 sm:w-full text-white">
          {/* Name & Role */}
          <h1 className="text-5xl font-bold text-secondary mb-3">{about.name}</h1>
          <h2 className="text-xl uppercase text-tertiary font-semibold mb-5">
            {about.role}
          </h2>

          {/* Description */}
          <p className="mb-5 text-lg leading-7">{about.description}</p>

          {/* Two Column Info Grid */}
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-1 text-lg">

            <p>
              <b>Birthday:</b> {about.birthday}
            </p>
            <p>
              <b>Age:</b> {about.age}
            </p>

            {/* <p>
              <b>Website:</b> {about.website}
            </p> */}
            <p>
              <b>Degree:</b> {about.degree}
            </p>

            <p>
              <b>Phone:</b> {about.phone}
            </p>
            {/* <p>
              <b>Freelance:</b> {about.freelance}
            </p> */}

            <p>
              <b>Email:</b> {about.email}
            </p>
            <p>
              <b>Location:</b> {about.location}
            </p>

          </div>
        </div>
      </div>

      {/* SKILLS SECTION */}
      <div className="py-10 bg-primary mx-32 sm:mx-5">
        <h1 className="text-tertiary text-2xl mb-5">
          Skills & Technologies
        </h1>

        <div className="flex flex-wrap gap-5 mt-3">
          {about.skills?.map((skill, index) => (
            <div
              key={index}
              className="border border-tertiary py-3 px-6 rounded-md bg-black bg-opacity-30"
            >
              <h1 className="text-tertiary">{skill}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
