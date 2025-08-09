import React from "react";
import { Textarea } from "../components/ui/textarea";

export default {
  title: "Components/Textarea",
  component: Textarea,
};

export const Default = {
  args: {
    placeholder: "Enter your message...",
  },
};

export const WithValue = {
  args: {
    placeholder: "Enter your feedback",
    value: "This is some sample text in the textarea.",
  },
};

export const Disabled = {
  args: {
    placeholder: "This textarea is disabled",
    disabled: true,
  },
};

export const Large = {
  args: {
    placeholder: "Large textarea for longer content",
    className: "min-h-[120px]",
  },
};
