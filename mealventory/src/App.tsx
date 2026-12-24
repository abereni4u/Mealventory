import { useState } from 'react';
import CreatePantry from './components/CreatePantry.tsx';
import NamePantry from './components/NamePantry.tsx';
import './App.css'


function App() {

   const [isCreating, setIsCreating] = useState(false);
   const [pantryName, setPantryName] = useState("");

   function handleCreateClick(){
      setIsCreating(true);
   }

   function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>){
      e.preventDefault(); // so the page doesn't refresh on submit
      setPantryName("");
      setIsCreating(false);
   }


   if(isCreating === false){
      return (
         <CreatePantry onCreateClick={handleCreateClick} />
      );
   }

   else{
      return(
         <NamePantry onNameSubmit = {handleSubmit} pantryName={pantryName} onNameChange={setPantryName}/>
      );
   }
   
}

export default App
