function ManagerDashboard() {
    
    const checkendpoint=async()=>{
    const response=await API.get("/api/get");
    console.log(response.data)
}

    return (
        <> 
       <h1>Manager Dashboard</h1>
    <button onClick={checkendpoint}>Click API</button>
    </>

    );
}

export default ManagerDashboard;
