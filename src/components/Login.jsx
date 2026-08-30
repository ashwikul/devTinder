import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );

      dispatch(addUser(res.data));
      navigate("/");
    } catch (e) {
      console.log("error", e);
      setError(e?.response?.data || "Something went wrong");
    }
  };

  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true },
      );

      dispatch(addUser(res.data.data));
      navigate("/profile");
    } catch (e) {
      console.log("error", e);
      setError(e?.response?.data || "Something went wrong");
    }
  };
  return (
    <div className="flex justify-center mt-10">
      <div className="card bg-base-300 w-96 shadow-sm ">
        <div className="card-body">
          <h2 className="card-title justify-center">
            {isLoginForm ? "Login" : "SignUp"}
          </h2>
          {!isLoginForm && (
            <>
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
                  placeholder="Last Name"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>
            </>
          )}
          {/* email */}

          <fieldset className="fieldset">
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              type="text"
              value={emailId}
              id="name"
              className="input"
              placeholder="Email"
              onChange={(e) => setEmailId(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              type="text"
              value={password}
              id="name"
              className="input"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </fieldset>
          <p className="text-red-700 text-sm">{error}</p>
          <div className="card-actions justify-center mt-4">
            <button
              className="btn btn-primary"
              onClick={isLoginForm ? handleLogin : handleSignUp}
            >
              {isLoginForm ? "Login" : "SignUp"}
            </button>
          </div>
          <p
            className=" text-sm font-semibold text-center cursor-pointer mt-4"
            onClick={() => {
              setIsLoginForm(!isLoginForm);
            }}
          >
            {isLoginForm
              ? "New user? Signup here"
              : "Existing user? Login here"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
