import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../store/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log("res", res.data.data);
      dispatch(addConnection(res.data.data));
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchConnections();
  }, []);
  if (!connections) return;
  if (connections.length === 0)
    return (
      <h1 className="flex justify-center items-center min-h-screen">
        No connections found
      </h1>
    );
  return (
    <div className="flex flex-col gap-10 justify-center items-center my-10">
      <h1 className="text-bold text-2xl">Connections</h1>
      {connections.map((connection, i) => (
        <div key={i} className="list bg-base-200 rounded-box shadow-md w-2xl">
          <div className="list-row items-center">
            {/* Profile Image */}
            <div>
              <div className="avatar">
                <div className="w-16 rounded-full">
                  <img src={connection.photoUrl} alt={connection.firstName} />
                </div>
              </div>
            </div>

            {/* User Details */}
            <div className="list-col-grow">
              <div className="font-semibold text-lg">
                {connection.firstName} {connection.lastName}
              </div>

              <div className="text-sm opacity-70">{connection.about}</div>

              <div className="flex gap-2 mt-1">
                {connection.skills?.map((skill) => (
                  <span key={skill} className="badge badge-outline">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Connections;
