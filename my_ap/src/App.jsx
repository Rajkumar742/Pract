import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      
      {/* Container */}
      <div className="flex flex-col items-center gap-1">
        
        {/* Form */}
        {isLogin ? <Login /> : <Signup />}

        {/* Toggle Text */}
        <p className="text-sm mt-1">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-500 ml-1 font-semibold hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

      </div>

    </div>
  );
}

export default App;