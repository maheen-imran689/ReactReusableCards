let ReusableCard = (props) =>{
    return(
        <>
        <div className="card">
            {/* <h4></h4> */}
            <div className="imgHol">
             <img className="image" src={props.image} alt="#" />

            </div>
             <div>
                <ul>
                    <li>Name : {props.name}</li>
                    <li>Designation : {props.designation}</li>
                    <li>Salary : {props.salary}</li>
                    <li>Status : {props.status}</li>
                </ul>
             </div>
        </div>
        </>
    )
}
export default ReusableCard;