import Button from "./components/Button";
import Alert from "./components/Alert";
import { useState } from "react";
function App(){

  const [alertVisible, setAlertVisible]= useState(false);
  return (<div>
  {alertVisible && <Alert onClose={() => setAlertVisible(false)}>My alert</Alert>}  
 <Button color="secondary" onClick={() => setAlertVisible(true)}> My button </Button>
  </div>);
}
export default App;

/*import Alert from "./components/Alert";
function App(){
  return <div>
   <Alert> Hello <span>World</span> </Alert> 
  </div>
}
export default App;*/

/*
import ListGroup from "./components/ListGroup";
function App(){
  let items=[ 'New York', 'San Franciso', 'Tokyo', 'London', 'Paris'];

  const handleSelectItem = (item: string) => {
    console.log(item);
  }
  return <div>
    <ListGroup items={items} heading="Cities" onSelectItem={handleSelectItem}/>
    </div>
}
export default App;
*/