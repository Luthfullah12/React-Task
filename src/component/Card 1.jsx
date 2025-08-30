export const Card1 = () =>{
    return(
        <>
       <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition duration-300">
      <img
        className="w-full h-48 object-cover"
        src="https://cfoawards-ea.com/wp-content/uploads/2024/09/1050-2000x1500-1.jpg"
        alt="Card Preview"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">Card Title</h2>
        <p className="text-gray-600 text-sm mt-2">
        this is a mountain view see 
        </p>
      </div>
      <div className="px-4 pb-4">
        <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </div>
        </>
    )
}