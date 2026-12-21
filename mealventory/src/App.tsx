import { useState } from 'react'
import CreatePantry from './components/CreatePantry.tsx';
import './App.css'


function App() {

   const [isCreating, setIsCreating] = useState(false);

   function handleCreateClick(){
      console.log("clicked");
      setIsCreating(true);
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
                  <form className='flex flex-col gap-3'>
                     <label>Name your pantry</label>
                     <input className="border-2" name="pantry_name" type="text" defaultValue={"Buffalo Pantry"} />
                     <button className="self-end cursor-pointer border-2 rounded-3xl px-2"
                        onClick={() => setIsCreating(false)} > 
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
