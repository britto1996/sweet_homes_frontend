import Image from 'next/image';
import React from 'react'

const OAuth = ({ google, apple }: { google: string; apple: string }) => {
  return (
    <div className="flex items-center justify-center gap-4">
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-100 transition-colors duration-200">
        <Image src={google} alt="Google" width={20} height={20} />
        </div>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-100 transition-colors duration-200">
        <Image src={apple} alt="Apple" width={20} height={20} />
        </div>
    </div>
  )
}

export default OAuth