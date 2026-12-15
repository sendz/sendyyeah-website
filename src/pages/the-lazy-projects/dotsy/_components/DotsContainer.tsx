import React from "react";
import { Dot } from "./Dot";
type IDotsContainer = {
  amount: number;
  colors: string[];
  validateIfDifferent: (index: number) => void;
  grid: number;
  warning: boolean;
  disabled?: boolean;
};

export const DotsContainer = ({
                                amount,
                                colors,
                                grid,
                                disabled,
                                warning,
                                validateIfDifferent
                              }: IDotsContainer) => {
  return (
    <div
      className="grid-container"
      role="group"
      aria-label="Dots. Find the dot that has a different color."
      style={{
        padding: 4,
        width: "auto",
        display: "inline-grid",
        columnGap: 4,
        rowGap: 4,
        gridRow: grid,
        gridTemplateColumns: `${[...Array(grid)].map(() => "auto").join(" ")}`,
        border: "1px solid transparent",
        borderColor: `${warning ? "red" : "transparent"}`
      }}
    >
      {[...Array(amount)].map((_, index) => (
        <Dot
          disabled={disabled}
          key={index}
          label={`Dot ${index + 1}`}
          baseColor={colors[index]}
          onClick={() => validateIfDifferent(index)}
        />
      ))}
    </div>
  );
};
