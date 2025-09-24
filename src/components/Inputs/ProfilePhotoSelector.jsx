import { useRef, useState } from "react";
import {LuUser,LuUpload,LuTrash2} from "react-icons/lu"

const ProfilePhotoSelector = ({image,setImage}) => {

  const inputRef= useRef(null);
  const [previewUrl,setPreviewUrl]= useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(file){
        setImage(file);
        const previewUrl= URL.createObjectURL(file);
        setPreviewUrl(previewUrl);
    }
  };

  const handleRemoveImage = () =>{
    setImage(null);
    setPreviewUrl(null);
  }

  const onChooseFile = () =>{
    inputRef.current.click();
  };

  return <div className="flex justify-center mb-6">
    <input 
    type="file"
    accept="image/*"
    className="hidden"
    ref={inputRef}
    onChange={handleImageChange}
    />

   {!image ? (
    <div className="w-20 h-20 flex items-center justify-center bg-purple-100 rounded-full relative cursor-pointer mt-2">
        <LuUser className="text-3xl text-primary" />
        <button type="button"
         className="w-8 h-8 flex items-center justify-center bg-purple-600 rounded-full text-white absolute -bottom-1 -right-1 cursor-pointer"
          onClick={onChooseFile}>
        <LuUpload />
        </button>
        </div>
   ) : (
    <div className="relative">
        <img src={previewUrl} alt="profile picture" className="w-20 h-20 rounded-full object-cover" /> 
        <button type="button" className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1" onClick={handleRemoveImage}>
        <LuTrash2 />
        </button>
    </div>
   )
   }

  </div>
  
}

export default ProfilePhotoSelector;