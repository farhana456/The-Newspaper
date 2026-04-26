import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'

function FindUs() {
  return (
    <>
      <div>
        <h2 className="text-accent font-bold mb-4">Find Us On</h2>
      </div>
      <div className="mt-4 space-y-4">
        <button className="w-full btn bg-white text-black border-black flex items-center justify-start gap-2">
          <FaFacebook className="text-blue-600" size={18} />
          Facebook
        </button>
        <button className="w-full btn bg-white text-black border-black flex items-center justify-start gap-2">
          <FaTwitter className="text-sky-500" size={18} />
          Twitter
        </button>
        <button className="w-full btn bg-white text-black border-black flex items-center justify-start gap-2">
          <FaInstagram className="text-pink-500" size={18} />
          Instagram
        </button>
      </div>
    </>
  )
}

export default FindUs