import { useState } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { XCircle, Plus, Minus } from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)

  const decrementCount = () => setCount((prevCount) => prevCount - 1)
  const incrementCount = () => setCount((prevCount) => prevCount + 1)
  const resetCount = () => setCount(0)

  return (
    <div className="flex min-h-svh w-ful items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>shadcn template</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 items-center justify-center">
              <Button onClick={decrementCount}>
                <Minus />
              </Button>
              <span className="mx-4 text-xl text-center font-mono">{count}</span>
              <Button onClick={incrementCount}>
                <Plus />
              </Button>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" onClick={resetCount}>
              Reset
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

export default App
