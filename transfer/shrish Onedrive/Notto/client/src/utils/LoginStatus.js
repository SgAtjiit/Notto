const isLoggedIn = ()=>{
    const data = localStorage.getItem("token")
    if(data){
        return true;

    }
    else{
        return false;
    }
}
export default isLoggedIn;