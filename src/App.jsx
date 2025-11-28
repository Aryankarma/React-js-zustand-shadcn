import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-[350px] shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-center">Welcome 👋</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Enter your name" />
          <Button className="w-full">Continue</Button>
        </CardContent>
      </Card>
    </div>
  )
}