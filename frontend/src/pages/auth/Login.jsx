import { useState } from "react";
//usestate from react is used to remember variable values in browser
import { useNavigate } from "react-router-dom";
//use navigate is used to navigate between urls


//  const [email, setEmail] = useState("");
// this creates a variable called email and sets it to empty
// use state is used to save the variable in memory and show the changes in screen , in normal js variable changes but in screen doesn't update
/* <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        whenever in input box,text is typed, “setEmail updates the state, and React re-renders the UI.”

        */
function Login() {

  // React STATE (stores values)
  const [email, setEmail] = useState("");
  //setEmail function is created at runtime
  //react does something like this useState("") → [currentValue, updaterFunction] 

  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  // React Router function
  const navigate = useNavigate();

  
  // Runs when form is submitted

  function handleLogin(e) {
    e.preventDefault(); // stop page reload

    // JavaScript validation
    if (email === "" || password === "" || role === "") {
      alert("All fields are required");
      return;
    }

    //localStorage most important .. we must set role as localStorage so that we can use in protective layer to know the role we are using in that moment accross different files

    localStorage.setItem("role", role);


    // Role based navigation
    if (role === "client") {
      navigate("/client/dashboard");
    } else if (role === "admin") {
      navigate("/admin/dashboard");
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Email</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <label>Password</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <label>Login As</label><br />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select</option>
          <option value="client">Client</option>
          <option value="admin">Admin</option>
        </select>

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;


