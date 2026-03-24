import { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  const requirements = [
    { title: "numberOfChar", name: "At least 8 characters", isChecked: false },
    { title: "upperchar", name: "Contains uppercase character", isChecked: false },
    { title: "lowerchar", name: "Contains lowercase character", isChecked: false },
    { title: "digit", name: "Contains a digit", isChecked: false },
    { title: "specialChar", name: "Contains a special character", isChecked: false },
  ];

  const upperLetter = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z"
  ];

  const lowerLetter = upperLetter.map((letters) => letters.toLowerCase());
  const digits = ["0","1","2","3","4","5","6","7","8","9"];
  const specialChars = "!@#$%^&*()_+-=[]{}|;:'\",.<>?/`~";

  const [requirementData, setRequirement] = useState(requirements);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);

  const getPassowrd = (event) => {
    const value = event.target.value;
    setPassword(value);
    togggleRequirement(value);
  };

  const togggleRequirement = (value) => {
    setRequirement(requirements.map((req) => ({ ...req, isChecked: false })));

    for (let elem of value) {
      if (value.length >= 8) {
        setRequirement((prev) =>
          prev.map((req) =>
            req.title === "numberOfChar" ? { ...req, isChecked: true } : req
          )
        );
      }

      if (upperLetter.includes(elem)) {
        setRequirement((prev) =>
          prev.map((req) =>
            req.title === "upperchar" ? { ...req, isChecked: true } : req
          )
        );
      } else if (lowerLetter.includes(elem)) {
        setRequirement((prev) =>
          prev.map((req) =>
            req.title === "lowerchar" ? { ...req, isChecked: true } : req
          )
        );
      } else if (digits.includes(elem)) {
        setRequirement((prev) =>
          prev.map((req) =>
            req.title === "digit" ? { ...req, isChecked: true } : req
          )
        );
      } else if (specialChars.includes(elem)) {
        setRequirement((prev) =>
          prev.map((req) =>
            req.title === "specialChar" ? { ...req, isChecked: true } : req
          )
        );
      }
    }
  };

  const requirementslist = requirementData.map((requirement) => {
    return (
      <li key={requirement.title}>
        <input type="radio" checked={requirement.isChecked} readOnly />
        <span> {requirement.name}</span>
      </li>
    );
  });

  function toggleShowPassword() {
    setShowPassword((prev) => !prev);
  }

  const handleSubmit = () => {
    setPassword("");
    setRequirement(requirements.map((req) => ({ ...req, isChecked: false })));
  };

  return (
    <div>
      <h1>Create Password</h1>
      <p>Enter a secure Password</p>

      <div>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={password}
          onChange={getPassowrd}
          placeholder="Enter your password"
        />

        {showPassword ? (
          <i onClick={toggleShowPassword} className="fas fa-eye"></i>
        ) : (
          <i onClick={toggleShowPassword} className="fas fa-eye-slash"></i>
        )}
      </div>

      <h2>Password Requirements</h2>

      <ul>{requirementslist}</ul>

      <button onClick={handleSubmit} type="submit">
        Submit
      </button>
    </div>
  );
}

export default App;