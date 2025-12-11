import { createContext, useEffect } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const onSent = async (prompt) => {
    const response = await runChat(prompt);
    console.log("AI Response:", response);
  };

  // Only run once when component mounts
  useEffect(() => {
    onSent("What is React JS?");
  }, []);

  const contextValue = {
    sendMessage: onSent, // optional: provide function in context
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
