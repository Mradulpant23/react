const Card=(Props)=>{
    return (
    <div className='card text-center bg-black  p-10 border-r-2 text-white rounded-4xl '>
    

        <img className='h-30 w-30 rounded-full object-cover mx-auto' src="https://immg.co.id/immg-sing/images/Crayon-Shin-Chan-Movie.jpg" alt="" />
       
        <h1 className="m-2  text-4xl">{Props.user}</h1>
        <p className="m-2  text-2xl">{Props.p}</p> 
        <h2 className="m-2  text-2xl">{Props.age}</h2>
        <button className="m-2 text-4xl bg-black border-amber-50 border-2 pt-2 pb-2 pl-4 pr-4 rounded-3xl">click me</button>
      </div>  
    )
}

export default Card;