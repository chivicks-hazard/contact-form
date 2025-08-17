import { useState } from "react";
import { toast } from "sonner";

const Form = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formType, setFornType] = useState("sign-in");

  const fields = (type) => {
    switch (type) {
      case "sign-in":
        return (
          <>
            <h1 className="text-2xl font-semibold mb-3">Log In</h1>

            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
          </>
        );

      case "sign-up":
        return (
          <>
            <h1 className="text-2xl font-semibold mb-3">Sign Up</h1>

            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="firstName">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="lastName">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xl" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-black rounded focus:outline-none focus:bg-gray-50 bg-gray-200 text-lg"
              />
            </div>
          </>
        );
    }
  };

  async function handleSubmit(e, formType) {
    e.preventDefault();
    console.log(formType);

    if (formType === "sign-in") {
      try {
        const res = await fetch("http://localhost:3001/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
          toast.success("Login Successful");
          setEmail("");
          setPassword("");
        }
      } catch (error) {
        console.log(error);
      }
    } else if (formType === "sign-up") {
      try {
        const res = await fetch("http://localhost:3001/api/sign-up", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ firstName, lastName, email, password }),
        });

        if (res.ok) {
          toast.success("Sign-Up Successful");
          setFirstName("");
          setLastName("");
          setEmail("");
          setPassword("");
          setFornType("sign-in");
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  return (
    <form
      action=""
      onSubmit={(e) => handleSubmit(e, formType)}
      className="flex flex-col gap-4 border border-black rounded-md bg-gray-400 p-10"
    >
      {fields(formType)}

      <p className="text-center">
        {formType === "sign-in"
          ? "Don't have an account?"
          : "Already have an account?"}{" "}
        <a
          onClick={() => {
            if (formType === "sign-in") {
              setFornType("sign-up");
            } else if (formType === "sign-up") {
              setFornType("sign-in");
            }
          }}
          className="cursor-pointer hover:text-gray-900 text-gray-600"
        >
          {formType === "sign-in" ? "Sign Up" : "Log In"}
        </a>
      </p>

      <button
        type="submit"
        className="bg-black text-white hover:bg-gray-800 active:bg-gray-600 rounded mt-2 p-2"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
