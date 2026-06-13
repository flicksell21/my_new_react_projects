import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'
import { Cards } from './components/Cards';

function App() {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`);
    setData(response.data)
    console.log(response.data);
  }
  useEffect(function(){
     getData()
  },[index])

  // let printData = <h3 className='text-gray-300 text-xl absolute top-1/2 left-1/2 translatex-1/2'>Loading......</h3>
  let printData = (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    <div
      aria-label="Orange and tan hamster running in a metal wheel"
      role="img"
      className="wheel-and-hamster"
    >
      <div className="wheel"></div>

      <div className="hamster">
        <div className="hamster__body">
          <div className="hamster__head">
            <div className="hamster__ear"></div>
            <div className="hamster__eye"></div>
            <div className="hamster__nose"></div>
          </div>

          <div className="hamster__limb hamster__limb--fr"></div>
          <div className="hamster__limb hamster__limb--fl"></div>
          <div className="hamster__limb hamster__limb--br"></div>
          <div className="hamster__limb hamster__limb--bl"></div>
          <div className="hamster__tail"></div>
        </div>
      </div>

      <div className="spoke"></div>
    </div>

    <h3 className="text-gray-300 text-xl text-center mt-4">
      Loading......
    </h3>
  </div>
);

  if(data.length>0){
    printData = data.map(function(e,idx){
     return (
     <div key={idx} className='border-amber-500 border-2 py-2 px-2 bg-emerald-950'>
      <Cards e={e}/>
      </div>
      );
    })
  }
  return (
    <>
   <div className='bg-black overflow-auto h-screen p-4 text-white'>
  <h1 className='font-bold text-4xl text-amber-600 text-center py-10'>
    Image Gallery API
  </h1>

  {/* <button
    onClick={getData}
    className='font-bold text-2xl bg-green-500 py-5 px-3 m-10 rounded active:scale-95'
  >
    Get Data
  </button> */}

  <div className='justify-center flex flex-wrap h-[72%] gap-4 '>
    {printData}
  </div>
  <div className='flex justify-center gap-6 items-center p-4'>
    <button style={{opacity: index == 1 ? 0.6 : 1}}
    onClick={()=>{
     if(index>1){
      setIndex(index-1)
      setData([])
     }
    }}
    className='bg-amber-500 rounded text-sm cursor-pointer active:scale-95 text-black py-2 px-4'>Prev</button>
    <h4 className='text-white'>Page {index}</h4>
    <button onClick={()=>{
      setData([])
      setIndex(index+1)
    }}
    className='bg-amber-500 rounded text-sm cursor-pointer active:scale-95 text-black py-2 px-4'>Next</button>
  </div>
</div>
    </>
  )
}

export default App
