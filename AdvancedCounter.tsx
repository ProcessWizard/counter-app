let CounterApp: React.FC = () => {
  let [count, setCount] = useState<number>(0)
  let [stepValue, setStepValue] = useState<number>(1)
  let [countHistory, setCountHistory] = useState<number[]>([0])
  let [saved, setSaved] = useState<boolean>(false)

   let updateCount = (newCount: number) => {
    setCount(newCount)
    setCountHistory(prev => [...prev, newCount])
    setSaved(true)

    setTimeout(() => setSaved(false), 1500)
  }

  let increment = () => updateCount(count + stepValue)
  let decrement = () => updateCount(count - stepValue)
  let reset = () => {
    setCount(0)
    setCountHistory([0])
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

    useEffect
}
