
import React from "react";
import { Button } from "../components/ui/Button";

export default {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
        "gradient",
        "subtle"
      ]
    },
    size: {
      control: { type: "select" },
      options: ["default", "sm", "lg", "icon"]
    },
    children: { control: "text" }
  },
};

const Template = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: "Button",
  variant: "default",
  size: "default"
};

export const Destructive = Template.bind({});
Destructive.args = {
  children: "Destructive",
  variant: "destructive",
  size: "default"
};
