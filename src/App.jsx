import { useState } from "react";
import GetGuests from "./hooks/GetGuests";
import GuestList from "./components/GuestList";
import GuestDetails from "./components/GuestDetails";
import "./index.css";

export default function App() {
  const [selectedGuest, setSelectedGuest] = useState();
  
  const { guests, loading, error } = GetGuests(
    "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2505-ftb-ct-web-pt/guests"
  );
  console.log(guests)
  console.log("loading", loading);
  console.log("error", error)
  
  return (
    <>
      <header>
        <h1>Guest List</h1>
      </header>
      <main>
        <GuestList guests={guests} setSelectedGuest={setSelectedGuest}/>
        <GuestDetails selectedGuest={selectedGuest} setSelectedGuest={setSelectedGuest}/>
      </main>
    </>);
}
