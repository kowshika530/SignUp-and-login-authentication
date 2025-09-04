import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "axios";   // ✅ add this

export default function Login() {
  const [data, setData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handelchange = (e) => {
    setData((pre) => ({ ...pre, [e.target.name]: e.target.value }));
  };

  const handelSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data: res } = await API.post("http://localhost:4000/api/auth", data); // ✅ use axios
      localStorage.setItem("token", res.token);
      navigate("/");
    } catch (err) {
      const msg = err?.response?.data || err?.response?.message || "Login failed";
      setError(typeof msg === "string" ? msg : "Login failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <h3 className="mb-4 text-center text-success fw-bold">Login</h3>
              {error && <p className="text-danger mt-3">{error}</p>}
              <form onSubmit={handelSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    onChange={handelchange}   // ✅ fixed
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    onChange={handelchange}   // ✅ fixed
                    required
                  />
                </div>
                {/* Login Button */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-success btn-lg">
                    Login
                  </button>
                </div>
              </form>
              <div className="text-center mt-4">
                <span>Don’t have an account?</span>
                <Link to="/signup" className="text-primary fw-bold">
                  SignUp
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
