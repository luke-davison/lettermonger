import React, { useContext } from "react";

import type { Letter } from "../../../types/Game";

export const ShopRowContext = React.createContext<
  [Letter[], (letters: Letter[]) => void]
>([[], () => undefined]);

export const useShopRow = () => {
  const [shopRow, setShopRow] = useContext(ShopRowContext);

  const topRow = shopRow.filter((letter) => letter.ability !== "Wild");
  const extrasRow = shopRow.filter((letter) => letter.ability === "Wild");

  return {
    shopRow,
    setShopRow,
    topRow,
    extrasRow
  };
};
