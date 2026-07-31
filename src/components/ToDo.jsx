import "../style/todo.css";
function ToDo() 
{
    return (<><header className="hero">
        My Todo list
        </header>
        
        <div className="main-container">
            <div className="row">
                <div className="item">
                    <label>Add Task</label>
                </div>
                <div className="item">
                    <input type="text" />
                </div>
            </div>


            <div className="row">
                <div className="item">
                    <label>Add Description</label>
                </div>
                <div className="item">
                    <textarea></textarea>
                </div>
            </div>


            <div className="row">
                <div className="item">
                    <label>Task Kind</label>
                </div>
                <div className="item">
                    <select>
                        <option>Personal</option>
                        <option>College</option>
                        <option>Shopping</option>
                        <option>Workout</option> 
                    </select>
                </div>
            </div>


            <div className="row">
                <div className="item">
                    <label>Due Date</label>
                </div>
                <div className="item">
                    <input type="date" />
                </div>
            </div>


            <div className="row">
                <div className="item">
                    <label>Due Time</label>
                </div>
                <div className="item">
                    <input type="time" />
                </div>
            </div>



            <div className="row">
                <div className="item">
                    
                </div>
                <div className="item">
                    <button>Add Task</button>
                </div>
            </div>

        </div>
        
        </>)
}

export default ToDo;
