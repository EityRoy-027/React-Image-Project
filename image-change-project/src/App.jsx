import { useState } from "react"


function App() {

const [img, setImg] =useState('doggy.jpg');
const [index, setIndex] =useState(1);


function nextBtn(){

setIndex((index)=> index+1);
console.log(index);
  if(index===1){
    setImg('doggy.jpg');
    setIndex(2);
  }
  
  else if(index===2){
    setImg('doggy2.jpg');
    setIndex(3);
  }

   else if(index===3){
    setImg('doggy3.jpg');
    setIndex(1);
  }
 
}

function prevBtn(){
  setIndex((index)=> index-1)
  console.log(index);
  if(index===3){
    setImg('doggy3.jpg');
    setIndex(2);
  }
  
  else if(index===2){
    setImg('doggy2.jpg');
    setIndex(1);
  }

   else if(index===1){
    setImg('doggy1.jpg')
    setIndex(3);
  }
 
}

  return (
    <>
      
  <div className="h-screen flex flex-col">
    
  <div className="w-full h-full flex flex-col gap-8 p-8 ">
    
 <div className="font-bold text-4xl">Image Carousel</div>

 <div className="relative w-[800px] h-[500px]">

  <div className="absolute"><img className="w-[800px] h-[500px]" src={img} alt="" /></div>
  {/* <div className="absolute"><img className="w-[800px] h-[500px]"  src="doggy2.jpg" alt="" /></div>
  <div className="absolute"><img className="w-[800px] h-[500px]"  src="doggy3.jpg" alt="" /></div> */}

 </div>

 <div className="flex gap-4 ">
  <button onClick={prevBtn} className="w-[120px] h-[50px] bg-pink-400 rounded-md text-white">Previous</button>
  <button onClick={nextBtn} className="w-[120px] h-[50px] bg-pink-400 rounded-md text-white">Next</button>
 </div>
    
 </div>  
    
  </div>   
               
    </>
  )
}

export default App
