interface CreatePantryProps{
    onCreateClick: () => void;
}


function CreatePantry(props: CreatePantryProps){
    return (
        /*
        <> <----- this is a React Fragment. Used to make a single parent from which to place
         all child tags. Can't return more than one parent element so use this.
         </> <----- close React Fragment with this
        */
        <div className="min-h-screen flex flex-col bg-slate-100 p-8"> 
            <h1>Mealventory</h1>
            <div className="flex items-center justify-center flex-1">
                <button className="relative bg-white border-2 
                border-slate-900 rounded-4xl px-10 py-12 " 
                onClick= {props.onCreateClick}> 
                Create a pantry
                    <span className="absolute -bottom-3 -right-3 
                    flex items-center justify-center bg-white border-2 border-slate-900 
                    rounded-2xl w-10 h-10 text-2xl leading-none pb-2 font-bold cursor-pointer">
                    +
                    </span>
                </button>
            </div>
        </div>
    );
}

export default CreatePantry;