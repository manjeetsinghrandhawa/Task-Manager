import Template from "../components/Template";
import Navbar from "../components/Navbar";

function Login() {
  return (
    <><Navbar /><Template
          title="Welcome Back"
          description1="Login to manage and track tasks."
          description2="Task management made simple."
          image="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          formType="login" /></>
  );
}

export default Login;