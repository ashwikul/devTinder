import React, { useState } from "react";
import { useDispatch } from "react-redux";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../store/userSlice";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender);
  const [about, setAbout] = useState(user.about);
  const [skills, setSkills] = useState(user.skills || "");
  const [isPremium] = useState(user.isPremium);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const saveProfile = async () => {
    //clear errors
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          about,
          photoUrl,
          skills,
        },
        { withCredentials: true },
      );

      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 400);
    } catch (e) {
      console.log("STATUS:", e.response?.status);
      console.log("DATA:", e.response?.data);
      console.log("FULL ERROR:", e);
      setError(e.response?.data || "Something went wrong");
    }
  };
  return (
    <div className=" flex gap-4 justify-center mt-10">
      <div className="card bg-base-300 w-96 shadow-sm ">
        <div className="card-body">
          <h2 className="card-title justify-center">Edit Profile</h2>
          {/* email */}

          <fieldset className="fieldset">
            <label className="label" htmlFor="firstName">
              First Name
            </label>
            <input
              type="text"
              value={firstName}
              id="firstName"
              className="input"
              placeholder="First Name"
              onChange={(e) => setFirstName(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="lastName">
              Last Name
            </label>
            <input
              type="text"
              value={lastName}
              id="lastName"
              className="input"
              placeholder=" Last Name"
              onChange={(e) => setLastName(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="photoUrl">
              Photo URL
            </label>
            <input
              type="text"
              value={photoUrl}
              id="photoUrl"
              className="input"
              placeholder="Photo URL"
              onChange={(e) => setPhotoUrl(e.target.value)}
            />
          </fieldset>
          <div className="flex gap-5 items-center">
            <fieldset className="fieldset">
              <label className="label" htmlFor="age">
                Age
              </label>
              <input
                type="number"
                value={age}
                id="age"
                className="input"
                placeholder="Age"
                onChange={(e) => setAge(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <label className="label">Gender</label>
              <div className="dropdown ">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn m-1 capitalize input"
                >
                  {gender || "Gender"}
                </div>
                <ul
                  tabIndex={-1}
                  className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
                >
                  <li>
                    <button onClick={() => setGender("male")}>Male</button>
                  </li>
                  <li>
                    <button onClick={() => setGender("female")}>Female</button>
                  </li>
                  <li>
                    <button onClick={() => setGender("other")}>Other</button>
                  </li>
                </ul>
              </div>
            </fieldset>
          </div>

          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-64 border p-4  cursor-not-allowed">
            <label className="label  cursor-not-allowed">
              <input
                type="checkbox"
                className="toggle  cursor-not-allowed"
                checked={user.isPremium}
                onClick={(e) => e.preventDefault()}
              />
              Premium Member
            </label>
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="skills">
              Skills
            </label>
            <input
              type="text"
              value={skills}
              id="skills"
              className="input"
              placeholder="Enter your skills"
              onChange={(e) => setSkills(e.target.value)}
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label" htmlFor="about">
              About
            </label>
            <textarea
              id="about"
              value={about}
              className="textarea h-24"
              placeholder="About"
              onChange={(e) => setAbout(e.target.value)}
            ></textarea>
          </fieldset>

          <p className="text-red-700 text-sm">{error}</p>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={saveProfile}>
              Save Profile
            </button>
          </div>
        </div>
      </div>
      <div className="flex-0">
        <UserCard
          user={{ firstName, lastName, age, gender, about, photoUrl }}
        />
      </div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile Saved successfully.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
