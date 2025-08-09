import React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-2xl font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

// Example usage component
function ExampleCard() {
  return (
    <Card className="max-w-sm mx-auto bg-white shadow-xl rounded-2xl border border-gray-200">
      <CardHeader>
        <CardTitle>Upgrade Your Plan</CardTitle>
        <CardDescription>
          Access premium features to boost your productivity and workflow.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
          <li>Unlimited project creation</li>
          <li>Priority customer support</li>
          <li>Team collaboration tools</li>
        </ul>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <button className="w-full bg-blue-500 text-white px-4 py-2 rounded">
          Upgrade Now
        </button>
        <button className="w-full border border-gray-300 px-4 py-2 rounded">
          Learn More
        </button>
      </CardFooter>
    </Card>
  );
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  ExampleCard,
};
