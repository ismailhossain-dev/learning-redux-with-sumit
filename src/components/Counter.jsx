import Button from "./Button";

const Counter = ({ onIncrement, onDecrement, count }) => {
  return (
    <div className="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
      {/* button handler name props ta pataitesi  */}
      <p>{count}</p>
      <div className="flex gap-6">
        <Button handler={onIncrement}>Increment</Button>
        <Button type="danger" handler={onDecrement}>
          Decrement
        </Button>
      </div>
    </div>
  );
};

export default Counter;
