import React, { useContext } from "react";

export const KeyboardSettingsContext = React.createContext<
  "standard" | "query"
>("standard");

export const useKeyboardSetting = () => {
  return useContext(KeyboardSettingsContext);
};
