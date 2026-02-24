import React from "react";
import "./FeedbackApp.css";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { FaTrash } from "react-icons/fa";



const FeedbackApp = () => {
  // const [Messages, setMessages] = useState([]);
  const [DATA, setDATA] = useState([]);
  const Delete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Feedback?")) return;
    try {
      await fetch(`http://localhost:3300/api/v1/Feedback_Router/${id}`, { method: "DELETE" });
      toast.success("Feedback Deleted Successfully!");
      getDATA(); // list refresh
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const {
    reset,
    handleSubmit,
    register
  } = useForm();

  const getDATA = async () => {
    try {
      const res = await fetch("http://localhost:3300/api/v1/Feedback_Router/Get");
      if (!res.ok) {
        toast.error("Failed to Get Name");
      }
      const data = await res.json();
      console.log("Data:", data);
      setDATA(data);


    } catch (error) {
      console.error("Error fetching Names:", error.message);
    }
  }

  const onSubmit = async (formData) => {
    console.log("Form Data:", formData);
    try {
      // Step 2: Backend ko JSON data bhejo
      const adData = {
        Name: formData.Name,
        Message: formData.Message

      };

      // Step 3: Backend API call with JSON
      const res = await fetch(`http://localhost:3300/api/v1/Feedback_Router`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(adData)
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Feedback Error 🚨");
        return;
      }

      toast.success("Feedback Added successfully");
      reset();
      getDATA();
    } catch (error) {
      console.error("Error:", error);
      toast.error("Server Error 🚨");
    }
  };

  useEffect(() => {
    getDATA();
  }, [])

  return (
    <>
      <div className="feedback-wrapper">
        <h1>Share Your Feedback 💬</h1>


        <div className="feedback-container">
          <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("Name")} type="text" placeholder="Your Name" required />
            <textarea {...register("Message")} rows="4" placeholder="Write your feedback..." required></textarea>
            <button type="submit">Submit Feedback 💬</button>
          </form>


          <div className="feedback-list">
            {DATA.length === 0 ? (
              <p>No feedback yet...</p>
            ) : (
              DATA.map((item) => (
                <div key={item._id} className="feedback-item">
                  <strong>{item.Name}: </strong>
                  <details>
                    <summary>View Message</summary>
                    <p style={{color:"blue"}}>{item.Message}</p>
                  </details>
                  <button className="delete-btn" onClick={() => Delete(item._id)}> Delete <FaTrash color="white" /> </button>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default FeedbackApp;
