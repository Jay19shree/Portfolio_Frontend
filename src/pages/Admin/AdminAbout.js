import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";
import { ShowLoading, HideLoading } from "../../redux/rootSlice";
import axios from "axios";

function AdminAbout() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);

  const [aboutData, setAboutData] = useState({
    profileImage: "",
    role: "",
    description: "",
    birthday: "",
    age: "",
    // website: "",
    phone: "",
    email: "",
    degree: "",
    // freelance: "",
    location: "",
    skills: []
  });

  const [newSkill, setNewSkill] = useState("");

  // Load existing about data
  useEffect(() => {
    if (portfolioData?.about) {
      setAboutData(portfolioData.about);
    }
  }, [portfolioData]);

  // Submit handler
  const onSubmit = async () => {
    try {
      dispatch(ShowLoading());
      const response = await axios.post("https://portfolio-backend-4-t9wj.onrender.com/api/portfolio/update-about", aboutData);
      dispatch(HideLoading());

      if (response.data.success) {
        message.success("About section updated successfully!");
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error("Something went wrong!");
    }
  };

  // Add skill
  const addSkill = () => {
    if (!newSkill.trim()) return message.warning("Enter a skill");
    setAboutData({ ...aboutData, skills: [...aboutData.skills, newSkill] });
    setNewSkill("");
  };

  // Remove skill
  const removeSkill = (index) => {
    setAboutData({
      ...aboutData,
      skills: aboutData.skills.filter((_, i) => i !== index),
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-5">Manage About Section</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Profile Image */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Profile Image URL"
          value={aboutData.profileImage}
          onChange={(e) =>
            setAboutData({ ...aboutData, profileImage: e.target.value })
          }
        />

        {/* Role */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Role (e.g., Full Stack Developer)"
          value={aboutData.role}
          onChange={(e) =>
            setAboutData({ ...aboutData, role: e.target.value })
          }
        />

        {/* Birthday */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Birthday"
          value={aboutData.birthday}
          onChange={(e) =>
            setAboutData({ ...aboutData, birthday: e.target.value })
          }
        />

        {/* Age */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Age"
          value={aboutData.age}
          onChange={(e) =>
            setAboutData({ ...aboutData, age: e.target.value })
          }
        />

        {/* Website */}
        {/* <input
          type="text"
          className="p-2 border"
          placeholder="Website URL"
          value={aboutData.website}
          onChange={(e) =>
            setAboutData({ ...aboutData, website: e.target.value })
          }
        /> */}

        {/* Phone */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Phone Number"
          value={aboutData.phone}
          onChange={(e) =>
            setAboutData({ ...aboutData, phone: e.target.value })
          }
        />

        {/* Email */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Email"
          value={aboutData.email}
          onChange={(e) =>
            setAboutData({ ...aboutData, email: e.target.value })
          }
        />

        {/* Degree */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Degree"
          value={aboutData.degree}
          onChange={(e) =>
            setAboutData({ ...aboutData, degree: e.target.value })
          }
        />

        {/* Freelance */}
         {/* <input
          type="text"
          className="p-2 border"
          placeholder="Freelance (Available/Not Available)"
          value={aboutData.freelance}
          onChange={(e) =>
            setAboutData({ ...aboutData, freelance: e.target.value })
          }
        /> */}

        {/* Location */}
        <input
          type="text"
          className="p-2 border"
          placeholder="Location"
          value={aboutData.location}
          onChange={(e) =>
            setAboutData({ ...aboutData, location: e.target.value })
          }
        />
      </div>

      {/* Description */}
      <textarea
        className="p-2 border w-full mt-5"
        rows="4"
        placeholder="Short Description"
        value={aboutData.description}
        onChange={(e) =>
          setAboutData({ ...aboutData, description: e.target.value })
        }
      ></textarea>

      {/* Skills */}
      <div className="mt-5">
        <h2 className="font-semibold mb-2">Skills</h2>

        <div className="flex gap-3">
          <input
            type="text"
            className="p-2 border w-full"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Add Skill"
          />
          <button onClick={addSkill} className="bg-green-600 text-white px-4">
            Add
          </button>
        </div>

        <div className="flex gap-3 flex-wrap mt-4">
          {aboutData.skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-200 px-4 py-2 rounded flex items-center gap-2"
            >
              <span>{skill}</span>
              <button
                className="text-red-600"
                onClick={() => removeSkill(index)}
              >
                x
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={onSubmit}
        className="bg-blue-600 text-white px-6 py-2 mt-6"
      >
        Save
      </button>
    </div>
  );
}

export default AdminAbout;
