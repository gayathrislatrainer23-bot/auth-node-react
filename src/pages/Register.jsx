import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("profilePic", profilePic);

    try {
      await api.post("/api/auth/register", formData, 
        {
        headers: { "Content-Type": "multipart/form-data" }
      }
    );

      alert("Registration success!");
      navigate("/login");   // REDIRECT
    } catch (err) {
      alert("Registration failed!",err);
    }
  };

  return (
    <div>
      <h2>Register</h2>

      {/* {preview && <img src={preview} width="100" alt="preview" />} */}

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} /><br/>
        <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} /><br/>
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} /><br/>
        <input type="file" onChange={handleFileChange} /><br/>
        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;
