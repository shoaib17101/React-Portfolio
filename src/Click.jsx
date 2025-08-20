function Click(){
//     let count=0
//  const hello=(name)=>{
//     if(count<5){
//         count++
//        console.log(`${name} clicked me ${count} times`);
//     }else{
//         console.log('Bas ka marha ');
        
//     }
//   }
  let eventhandler2= (e)=>{
    console.log(e.target.textContent='Clicked');
    
  }
    return(
        <>
        <button onClick={(e)=>{eventhandler2(e)
        }}>Click me</button>
        </>
    )
}
export default Click