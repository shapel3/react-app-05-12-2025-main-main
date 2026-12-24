import { useState } from "react";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("email ", email, " password ", password);
    // login-api(email, password);
  };

  return (
    <form onSubmit={(e) => handleSubmit(e)}>
      <label style={{ marginRight: "30px" }}>Email:</label>
      <input
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        value={email}
      />{" "}
      <br /> <br />
      <label>Password:</label>
      <input
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        value={password}
      />
      <div style={{ marginTop: "20px" }}>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

export default LoginForm;
