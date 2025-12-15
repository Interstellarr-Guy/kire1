import React from "react";
import Navbar from "./Navbar";
import { albumsData, songsData } from "../assets/assets";
import AlbumItems from "./AlbumItems";
import SongItems from "./SongItems";

const DisplayHome = () => {
    return(
        <div>
             <Navbar/>
             <div className=" mb-4">
                <p className=" my-5 font-bold text-2xl">Your top playlist</p>
                <div className="flex overflow-auto">
                     {albumsData.map((item,index)=>(
                        <AlbumItems 
                        key={index} 
                        name={item.name} 
                        desc={item.desc} 
                        id={item.id} 
                        image={item.image} />))}
                </div>

              
             </div>

             <div className=" mb-4">
                <p className=" my-5 font-bold text-2xl">Recently Played</p>
                <div className="flex overflow-auto">
                     {songsData.map((item,index)=>(
                        <SongItems 
                        key={index} 
                        name={item.name} 
                        desc={item.desc} 
                        id={item.id} 
                        image={item.image} />))}
                </div>
                
              
             </div>
        </div>
    )
}
export default DisplayHome