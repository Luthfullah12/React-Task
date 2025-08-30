export const Usercard = (props) =>{
    console.log(props,"fbfuvuvu");
    const{data} = props
    console.log(data,"defkma");
     if (!data) {
    return <p>No data received!</p>;
  }
    
    return(
        <>
              { data.map((item,index)=>(
                 <div style={{ width:"200px", border:"1px solid red",cellPadding:"20px"}} key={index}>
                <p>Name:{item.Name} </p>
                <p>Email: {item.email}</p>
                <p>Mobile: </p>
                <p>Age: </p>

            </div>

            ))}

        </>
        )
        }