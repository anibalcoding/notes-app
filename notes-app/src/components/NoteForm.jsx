import react, { use } from 'react'
import {useState} from 'react';



const NoteForm = ({notes, setNotes}) => {
   
    const [formData, setFormData] = useState({
        title: '',
        category: 'work',
        priority: 'Medium',
        description: ''
    })
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    
    }
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.title || !formData.description) return;

        // create note object
        const newNote = { id: Date.now(), ...formData };

        // Add notes to state
        setNotes([newNote, ...notes]);

        // Reset form data
        setFormData({
            title:'',
            category:'work',
            priority:'medium',
            description: '',
        });
    };


    return ( 
    <form onSubmit={handleSubmit} className='mb-6' >
        <div className="mb-4">
            <label htmlFor="title" className="block font-bold">
                Title
            </label>
            <input 
            name='title'
            type="text" 
            className="w-full p-2 border rounded-lg"
            value={formData.title} 
            onChange={handleChange}
            />
        </div>
        <div className="mb-4">
            <label htmlFor="category" className="block font-bold">
                Category
            </label>
            <select 
            name='category'
            type="text" 
            className="w-full p-2 border rounded-lg"
            value={formData.category} 
            onChange={handleChange}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
                </select>
        </div>
        <div className="mb-4">
            <label htmlFor="priority" className="block font-bold">
                Priority
            </label>
            <select
            name='priority' 
            type="text" 
            className="w-full p-2 border rounded-lg"
            value={formData.priority} 
            onChange={handleChange}>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Ideas">Ideas</option>
                </select>
        </div>
        <div className="mb-4">
            <label htmlFor="description" className="block font-bold">
                Description
            </label>
            <textarea
            name='description'
            type="text" 
            className="w-full p-2 border rounded-lg"
            value={formData.description} 
            onChange={handleChange}
            >
            </textarea>
        </div>
        <button className="w-full text-white py-2 rounded-lg cursor-pointer hover: bg-purple-600">
            Add Note
        </button>
    </form>
    )
}


export default NoteForm;