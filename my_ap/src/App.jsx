import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

function App() {
  const [isLogin, setIsLogin] = useState(true);
return (
  <div className="  bg-gray-200">
    
    <div className="flex flex-col items-center gap-2"> {/* 👈 controls spacing */}
      
      {isLogin ? <Login /> : <Signup />}

      <p className="text-sm">
        {isLogin ? "Don't have an account?" : "Already have an account?"}

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-blue-500 ml-1 font-semibold"
        >
          {isLogin ? "Sign Up" : "Login"}
        </button>
      </p>

    </div>

  </div>
);
  
}

export default App;