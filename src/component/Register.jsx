// import { useState } from "react";

import { useRef } from "react";

// export const Register = () => {
//     const [formData, setFormData] = useState({ name: "", email: "", message: "" });

//     const handleChange = (event) => {
//         const { name, value } = event.target;
//         setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
//     };
//     const handleSubmit = (event) => {
//         event.preventDefault();
//         alert(`Name: ${formData.name}, Email: ${formData.email}, Message: ${formData.message}`
//         );
//     };
//     return (
//         <>
//             <form onSubmit={handleSubmit}>

//                 <label htmlFor="name">Name:</label>
//                 <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
// <br/>
//                 <label htmlFor="email">Email:</label>
//                 <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
// <br/>
//                 <label htmlFor="message">Message:</label>
//                 <textarea id="message" name="message" value={formData.message} onChange={handleChange} />
// <br/>
//                 <button type="submit">Submit</button>
//             </form>
//         </>
//     )
// }

export const Register = () => {
    const selectRef = useRef(null);
    const checkboxRef = useRef(null);
    const inputRef = useRef(null);

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Input value:", inputRef.current.value);
        console.log("Select value:", selectRef.current.value);
        console.log("Checkbox value:", checkboxRef.current.checked);
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>
                    <p>Name:</p>
                    <input ref={inputRef} type="text" />
                </label>
            

                <label>
                    <p>Favorite color:</p>
                    <select ref={selectRef}>
                        <option value="red">Red</option>
                        <option value="green">Green</option>
                        <option value="blue">Blue</option>
                    </select>
                </label>
              

                <label>
                    <label>
                        Do you like React?
                        <input type="checkbox" ref={checkboxRef} />
                    </label>
                </label>
               
                <button type="submit">Submit</button>
            </form >
        </>
    )
}