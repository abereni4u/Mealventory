import { useState } from 'react'
import CreatePantry from './components/CreatePantry.tsx';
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
      return (
         <div className='min-h-screen flex flex-col bg-slate-100 p-8'>
            <h1>Mealventory</h1>
            <div className="flex-1 flex items-center justify-center">
               <div className='bg-white border-2 rounded-3xl p-8 flex items-center gap-6'>
                  <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
                     <label>Name your pantry</label>
                     <input className="border-2" name="pantry_name" type="text" value={pantryName} onChange={(e) => setPantryName(e.target.value)} />
                     <button className="self-end cursor-pointer border-2 rounded-3xl px-2"> 
                        SUBMIT
                     </button>
                  </form>
               </div>
            </div>
         </div>
      )
   }
   
}

export default App
