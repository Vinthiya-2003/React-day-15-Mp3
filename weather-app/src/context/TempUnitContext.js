import React, { createContext, useContext, useState } from "react";

const TempUnitContext = createContext();

export const TempUnitProvider = ({ children }) => {
  const [unit, setUnit] = useState("C"); // C or F
  const toggleUnit = () => {
    setUnit(unit === "C" ? "F" : "C");
  };

  return (
    <TempUnitContext.Provider value={{ unit, toggleUnit }}>
      {children}
    </TempUnitContext.Provider>
  );
};

export const useTempUnit = () => useContext(TempUnitContext);
