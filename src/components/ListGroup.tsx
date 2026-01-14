import { useState } from "react";

//Passing data via props
//{items: [], heading: string}
interface Props {
    items: string[];
    heading: string;
    //passing function via props
    // (item: string) => void
    onSelectItem: (item: string) => void 
}

function ListGroup({items, heading, onSelectItem}: Props) {
//managing state
//Hook
const [selectedIndex, setselectedIndex] = useState(-1);

  return ( //only tag or component can wrapped to over come this empty angular brackets
    // as we cannot write conditions inside jsx statements can be only done {} or else we can only write html and react components
    <>
        <h1>{heading}</h1> 
        <ul className="list-group">
        {items.map((item, index) => (
            <li className={ selectedIndex === index ? 'list-group-item active' : ' list-group-item '}
            key={item} 
            onClick={() => {setselectedIndex (index);
                onSelectItem(item);
            }}>{item}</li>
        ))}
        </ul>
    </>
  );
}

/*
import { useState } from "react";

//Passing data via props
//{items: [], heading: string}
interface Props {
    items: string[];
    heading: string;
}

function ListGroup({items, heading}: Props) {
//managing state
//Hook
const [selectedIndex, setselectedIndex] = useState(-1);

  return ( //only tag or component can wrapped to over come this empty angular brackets
    // as we cannot write conditions inside jsx statements can be only done {} or else we can only write html and react components
    <>
        <h1>{heading}</h1> 
        <ul className="list-group">
        {items.map((item, index) => (
            <li className={ selectedIndex === index ? 'list-group-item active' : ' list-group-item '}
            key={item} 
            onClick={() => {setselectedIndex (index);}}>{item}</li>
        ))}
        </ul>
    </>
  );
}
 */

/*
//Handling events
import { MouseEvent } from "react";
function ListGroup() {
let items=[ 'New York', 'San Franciso', 'Tokyo', 'London', 'Paris'];

//Event handler
const handleClick= (event: MouseEvent) => console.log(event)
  return ( //only tag or component can wrapped to over come this empty angular brackets
    // as we cannot write conditions inside jsx statements can be only done {} or else we can only write html and react components
    <>
        <h1>List</h1> 
        <ul className="list-group">
        {items.map((item, index) => (
            <li className="list-group-item" 
            key={item} 
            onClick={handleClick}>{item}</li>
        ))}
        </ul>
    </>
  );
}
 */

/*
function ListGroup() {
  // Conditional rendering example
  let items = ['New York', 'San Franciso', 'Tokyo', 'London', 'Paris'];

  items = [];

  // if (items.length === 0)
  //   return (
  //     <>
  //       <h1>List</h1>
  //       <p>No item found</p>
  //     </>
  //   );//dulication of heading is not good practice

  // const message = items.length === 0 ? <p>No item found</p> : null;

  // const getMessage = () => {
  //   return items.length === 0 ? <p>No item found</p> : null;
  // };

  return (
  //only tag or component can wrapped to over come this empty angular brackets
    // as we cannot write conditions inside jsx statements can be only done {} or else we can only write html and react components
    <>
      <h1>List</h1>
      {items.length === 0 ? <p>No item found</p> : null}
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
*/


/*
function ListGroup() {
//rendering list 
const items=[ 'New York', 'San Franciso', 'Tokyo', 'London', 'Paris'];

items.map(item => <li>{item}</li>)

  return ( //only tag or component can wrapped to over come this empty angular brackets
    <>
        <h1>List</h1> 
        <ul className="list-group">
        {items.map(item => <li key={item}>{item}</li>)
        }
        </ul>
    </>
  );
}
*/
/*function ListGroup() {
  return ( //only tag or component can wrapped to over come this empty angular brackets
    <>
        <h1>List</h1> 
        <ul className="list-group">
          <li className="list-group-item">An item</li>
          <li className="list-group-item">A second item</li>
          <li className="list-group-item">A third item</li>
          <li className="list-group-item">A fourth item</li>
          <li className="list-group-item">And a fifth one</li>
        </ul>
    </>
  );
}// view-> command palette-> view
*/

/*import {Fragment} from "react";
function ListGroup() {
  return ( //only tag or component can wrapped to over come this import fragment from react use as tag
    <Fragment>
        <h1>List</h1> 
        <ul className="list-group">
          <li className="list-group-item">An item</li>
          <li className="list-group-item">A second item</li>
          <li className="list-group-item">A third item</li>
          <li className="list-group-item">A fourth item</li>
          <li className="list-group-item">And a fifth one</li>
        </ul>
    </Fragment>
  );
}// view-> command palette-> view */

/*function ListGroup() {
  return ( //only tag or component can wrapped to over come this we use div select -> view - palette ->abbreviate wrap -> div
    <div>
        <h1>List</h1> 
        <ul className="list-group">
          <li className="list-group-item">An item</li>
          <li className="list-group-item">A second item</li>
          <li className="list-group-item">A third item</li>
          <li className="list-group-item">A fourth item</li>
          <li className="list-group-item">And a fifth one</li>
        </ul>
    </div>
  );
}// view-> command palette-> view */

export default ListGroup;
