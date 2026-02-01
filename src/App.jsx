import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import Counter from "./components/Counter";
import States from "./components/States";
import { decrement, increment } from "./components/features/counters/countersSlice";
function App() {
  //amre store teke data ante chate tahole use korbo redux er useSelector
  const counters = useSelector((state) => state.counters);
  //default chara normal export ke amra useDispatch er mardome ene taki
  const dispatch = useDispatch();
  const totalCount = counters.reduce((sum, current) => sum + current.value, 0);
  // receive counterId onIncrement for show sums property
  const handleIncrement = (counterId) => {
    //counter id store e increment e send kore ditesi
    //amra jodi dispatch multiple data pata te hoy thole object er mardome patabo jemon
    // dispatch(increment({
    //   example: counterId,
    //   hello: emxple
    // }))
    dispatch(increment(counterId));
  };
  //handleDecrement
  const handleDecrement = (counterId) => {
    dispatch(decrement(counterId));
  };
  return (
    <div className="w-auto h-screen p-15 bg-gray-100 text-slate-700">
      <h1 className="max-w-md mx-auto text-center text-2xl font-bold mb-5">
        Simple Counter Application
      </h1>
      <div className="flex flex-col gap-5">
        {/* we will show map 2 counter  */}
        {counters.map((counter) => (
          <Counter
            count={counter.value}
            key={counter.id}
            //giving id for callback function
            onIncrement={() => handleIncrement(counter.id)}
            onDecrement={() => handleDecrement(counter.id)}
          />
        ))}
        <States totalCount={totalCount} />
      </div>
    </div>
  );
}

export default App;
