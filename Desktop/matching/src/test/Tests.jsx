import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/Button";

export default function Tests() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <Input placeholder="Type something..." />

      <Card>
        <CardHeader>
          <CardTitle>Test Card</CardTitle>
        </CardHeader>
        <CardContent>This is some sample text inside the card.</CardContent>
      </Card>

      <Button>Primary Button</Button>
      <Button variant="outline" className="ml-4">
        Outline Button
      </Button>
    </div>
  );
}
