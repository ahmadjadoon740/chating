import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export default {
  title: "Components/Card",
  component: Card,
};

export const Default = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card description goes here</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is the card content area.</p>
        </CardContent>
      </>
    ),
  },
};

export const WithHeader = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Product Card</CardTitle>
          <CardDescription>Product description</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Product details and information would go here.</p>
        </CardContent>
      </>
    ),
  },
};
