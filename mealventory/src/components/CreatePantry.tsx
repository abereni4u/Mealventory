
function CreatePantry(){
    return (
        /*
        <> <----- this is a React Fragment. Used to make a single parent from which to place
         all child tags. Can't return more than one parent element so use this.
         </> <----- close React Fragment with this
        */
        <div className="min-h-screen flex flex-col bg-slate-100 p-8"> 
            <h1>Mealventory</h1>
            <div className="flex items-center justify-center">
                <button>Create a pantry</button>
            </div>
        </div>
    );
}

export default CreatePantry;