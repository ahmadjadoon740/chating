import React from "react";
import { Label } from "../components/ui/label";

export default {
  title: "Components/Label",
  component: Label,
};

export const Default = {
  args: {
    children: "Label Text",
  },
};

export const Required = {
  args: {
    children: "Required Field",
    className: "after:content-['*'] after:ml-0.5 after:text-red-500",
  },
};

export const Large = {
  args: {
    children: "Large Label",
    className: "text-lg font-semibold",
  },
};
