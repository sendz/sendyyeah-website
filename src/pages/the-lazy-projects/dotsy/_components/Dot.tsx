import React from "react";

type IDot = {
  baseColor: string;
  onClick: () => void;
  disabled?: boolean;
  label: string;
} & React.PropsWithChildren;

export const Dot = (props: IDot) => {
  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick={props.onClick}
      className="dot"
      aria-label={props.label}
      style={{
        backgroundColor: props.disabled ? "grey" : props.baseColor
      }}
    >
      {props.children}
    </button>
  );
};
