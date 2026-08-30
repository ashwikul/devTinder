import React, { useEffect } from "react";
import { addRequest, removeRequest } from "../store/requestSlice";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);
  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      console.log("res user removed", res);

      dispatch(removeRequest(_id));
    } catch (error) {
      console.log(error);
    }
  };
  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      console.log("res", res.data.data);
      dispatch(addRequest(res.data.data));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchRequests();
  }, []);
  if (!requests) return;
  if (requests.length === 0)
    return (
      <h1 className="flex justify-center my-10 min-h-screen text-2xl text-bold">
        No Requests found
      </h1>
    );
  return (
    <div className="flex flex-col gap-10 justify-center items-center my-10">
      <h1 className="text-bold text-2xl">Requests</h1>
      {requests.map((request) => (
        <div
          key={request._id}
          className="list bg-base-200 rounded-box shadow-md w-2xl"
        >
          <div className="list-row items-center">
            {/* Profile Image */}
            <div>
              <div className="avatar">
                <div className="w-16 rounded-full">
                  <img
                    src={
                      request.fromUserId.photoUrl ||
                      "https://geographyandyou.com/images/user-profile.png"
                    }
                    alt={request.fromUserId.firstName}
                  />
                </div>
              </div>
            </div>

            {/* User Details */}
            <div className="list-col-grow">
              <div className="font-semibold text-lg text-white">
                {request.fromUserId.firstName} {request.fromUserId.lastName}
              </div>

              <div className="text-sm opacity-70">
                {request.fromUserId.about}
              </div>

              <div className="flex gap-2 mt-1">
                {request.fromUserId.skills?.map((skill) => (
                  <span key={skill} className="badge badge-outline">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => reviewRequest("accepted", request._id)}
              >
                Accept
              </button>

              <button
                className="btn btn-outline btn-sm"
                onClick={() => reviewRequest("rejected", request._id)}
              >
                Ignore
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Requests;
