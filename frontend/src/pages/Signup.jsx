import Template from "../components/Template";
import Navbar from "../components/Navbar";

function Signup() {
  return (
    <><Navbar /><Template
          title="Create Your Account"
          description1="Join the task management system."
          description2="Manage work efficiently."
          image="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
          formType="signup" /></>
  );
}

export default Signup;