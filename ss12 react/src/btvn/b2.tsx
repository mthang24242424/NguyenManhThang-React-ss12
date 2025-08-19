const sum = (a: number, b: number): number => a + b;

const subtract = (a: number, b: number): number => a - b;

const multiply = (a: number, b: number): number => a * b;

const divide = (a: number, b: number): number => a / b;

const Calculation = () => {
  const a = 10;
  const b = 10;

  return (
    <>
      <h2>Danh sách kết quả</h2>
      <ul>
        <li>{a} + {b} = {sum(a, b)}</li>
        <li>{a} - {b} = {subtract(a, b)}</li>
        <li>{a} * {b} = {multiply(a, b)}</li>
        <li>{a} / {b} = {divide(a, b)}</li>
      </ul>
    </>
  );
};

export default Calculation;
