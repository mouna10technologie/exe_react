import ComponentC from "./ComponentC";
function ComponentB({ nom }) {
  return (
    <>
      <ComponentC nom={nom} />
    </>
  );
}
export default ComponentB;
