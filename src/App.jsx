import { Formik } from "formik";
import "./App.css";

const REGEX = {
  email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
};

function App() {
  function handleValidate(values) {
    const errors = {};

    if (!values.email) {
      errors.email = "Required!";
    } else if (!REGEX.email.test(values.email)) {
      errors.email = "Invalid email address!";
    }

    if (!values.password) {
      errors.password = "Required!";
    }

    return errors;
  }

  function onLoginSubmit(values, { resetForm }) {
    console.log(values);
    alert("Login successfully!");
    resetForm();
  }

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>Login</h1>
      <Formik
        initialValues={{ email: "", password: "" }}
        validate={handleValidate}
        onSubmit={onLoginSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <div
              className={`custom-input ${touched.email && errors.email ? "custom-input-error" : ""
                }`}
            >
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.email && errors.email && (
                <p className="error">{errors.email}</p>
              )}
            </div>

            <div
              className={`custom-input ${touched.password && errors.password ? "custom-input-error" : ""
                }`}
            >
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.password && errors.password && (
                <p className="error">{errors.password}</p>
              )}
            </div>

            <button type="submit">Submit</button>
          </form>
        )}
      </Formik>
    </div>
  );
}

export default App;