import { useState } from "react";
import Form from "./Form";
import { Toaster } from "sonner";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col justify-center items-center w-[100vw] h-[100vh] bg-gray-50">
        <Toaster richColors position="top-right" />
        <Form />
      </div>
    </>
  );
}

export default App;

