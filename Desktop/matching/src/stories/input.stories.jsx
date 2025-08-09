import React from "react";
import { Input } from "../components/ui/input";

export default {
  title: "Components/Input",
  component: Input,
};

export const Default = {
  args: {
    placeholder: "Enter text...",
  },
};

export const WithLabel = {
  args: {
    placeholder: "Enter your name",
    type: "text",
  },
};

export const Password = {
  args: {
    placeholder: "Enter password",
    type: "password",
  },
};

export const Disabled = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
};
