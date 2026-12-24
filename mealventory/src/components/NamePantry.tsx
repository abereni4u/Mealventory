
interface NamePantryProps{
    onNameSubmit: (e: React.SyntheticEvent<HTMLFormElement>) => void;
    pantryName: string;
    onNameChange: (name: string) => void;
}


function NamePantry(props: NamePantryProps) {
    return (
        <div className='min-h-screen flex flex-col bg-slate-100 p-8'>
        <h1>Mealventory</h1>
        <div className="flex-1 flex items-center justify-center">
            <div className='bg-white border-2 rounded-3xl p-8 flex items-center gap-6'>
                <form className='flex flex-col gap-3' onSubmit={props.onNameSubmit}>
                    <label>Name your pantry</label>
                    <input className="border-2" name="pantry_name" type="text" value={props.pantryName} onChange={(e) => props.onNameChange(e.target.value)} />
                    <button className="self-end cursor-pointer border-2 rounded-3xl px-2"> 
                    SUBMIT
                    </button>
                </form>
            </div>
        </div>
        </div>
    )
}

export default NamePantry;