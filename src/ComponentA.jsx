import ComponentB from "./ComponentB";
function ComponentA() {
  let nom = "Houda";
  return (
    <>
      <ComponentB nom={nom} />
    </>
  );
}
export default ComponentA;
