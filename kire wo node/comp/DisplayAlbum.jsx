import React, { useContext, useState } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { albumsData, assets, songsData } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const DisplayAlbum = ()=> {
    
    const {id} = useParams();
    const albumDatalocal =albumsData[id];
    const {playWithId} = useContext(PlayerContext);

    
    return(
        
        <>
        <Navbar/>
        <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
            <img className="w-48 rounded " src={albumDatalocal.image} alt="" />
             <div className="flex flex-col">
                <p>Playlist</p>
                <h2 className="text-4xl font-bold mb-4 md:text-6xl ">
                    {albumDatalocal.name}
                </h2>
                <h4>{albumsData.desc}</h4>
                
                <p className="mt-2">
                  <img className="w-5 inline-block" src={assets.spotify_logo} alt="" />
                  <b> Spootify</b>  210,004 |    
                  <b> 50 songs</b>| about 2hr 47 min
                </p>
               </div>
        </div>

        <div className="grid grid-cols-3  sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">
              <p className="mr-4">Title</p>
              <p>Album</p>
              <p className="hidden md:block" >Date added</p>
              <img className="m-auto w-4 " src={assets.clock_icon} alt="" />
        </div>
        <hr />
        {
            songsData.map((item,index)=>(
                <div key={index} onClick={()=>playWithId(item.id)} className="grid grid-cols-3 sm:grid-cols-4 gap-3 p-2 items-center           text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer">
                 <p>
                   <b className="mr-4 text-[#a7a7a7]">{index+1}</b>
                   <img className="w-10 mr-5 inline" src={item.image} alt="" />
                   {item.name}
                 </p>
                   <p className="text-[15]">{albumDatalocal.name}</p>
                   <p className="text-[15]">3 Days ago</p>
                   <p className="text-[15] m-auto text-center">{item.duration}</p>
                </div>
            ))
        }
        </>
    )
}
export default DisplayAlbum