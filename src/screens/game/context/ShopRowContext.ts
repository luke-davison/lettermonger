import React, { useContext } from "react";

import type { Letter } from "../../../types/Game";

export const ShopRowContext = React.createContext<
  [Letter[], (letters: Letter[]) => void]
>([[], () => undefined]);

export const useShopRow = () => {
  return useContext(ShopRowContext);
};
