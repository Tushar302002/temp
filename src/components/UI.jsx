import { useState } from 'react'
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

export default function UI({ textures, setTextures, layout, setLayout, setHoveredGroup, aaMode, setAaMode }) {
  const [openCategory, setOpenCategory] = useState('material') // 'material' or 'interaction' or null

  const textureGroups = {
    cushions: [
      { name: 'Beige', path: '/textures/Fabric0.jpg' },
      { name: 'Seize', path: '/textures/Fabric1.jpg' },
      { name: 'df', path: '/textures/Fabric2.jpg' },
    ],
    backCushions: [
      { name: 'Alfardo', path: '/textures/Fabric2.jpg' },
      { name: 'Mijo', path: '/textures/Fabric4.jpg' },
    ],
    decorativeCushions: [
      { name: 'Chijo', path: '/textures/Fabric3.jpg' },
      { name: 'Beige', path: '/textures/Fabric0.jpg' },
    ],
    armrest: [
      { name: 'Velvet Gray', path: '/textures/Fabric2.jpg' },
      { name: 'Velvet Blue', path: '/textures/Fabric4.jpg' },
    ],
    backSofa: [
      { name: 'Premium White', path: '/textures/Fabric1.jpg' },
      { name: 'Leather Green', path: '/textures/Fabric2.jpg' },
    ],
  }

  const handleSelect = (group, path) => {
    setTextures((prev) => ({
      ...prev,
      [group]: path,
    }))
  }

  const renderSection = (label, key) => (
    <div key={key}>
      <h3 className="text-lg font-medium mb-3">{label}</h3>
      <div className="grid grid-cols-3 gap-4 px-2">
        {textureGroups[key].map((tex) => (
          <div
            key={tex.name}
            onClick={() => handleSelect(key, tex.path)}
            onMouseEnter={() => setHoveredGroup(key)}
            onMouseLeave={() => setHoveredGroup(null)}
            className={`relative group cursor-pointer w-[60px] h-[60px] rounded-full border-2 transition-all duration-300 ${textures[key] === tex.path
              ? 'border-blue-500 scale-125 shadow-[0_0_10px_rgba(59,130,246,0.6)]'
              : 'border-gray-700 hover:border-gray-400'
              }`}
          >
            <img
              src={tex.path}
              alt={tex.name}
              className="w-full h-full rounded-full object-cover transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="h-full w-full bg-gray-900 text-white p-6 overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-6">Sofa Configuration</h2>

      {/* Layout Category */}
      <div className="border-b border-gray-700 pb-4 mb-4">
        <button
          onClick={() => setOpenCategory(openCategory === 'layout' ? null : 'layout')}
          className="flex items-center justify-between w-full text-left text-xl font-medium mb-2 cursor-pointer"
        >
          <span>Layout</span>
          {openCategory === 'layout' ? <FaChevronDown /> : <FaChevronRight />}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ${openCategory === 'layout' ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex gap-4 mt-2">
            {['left', 'right'].map((side) => (
              <button
                key={side}
                onClick={() => setLayout(side)}
                className={`px-4 py-2 cursor-pointer rounded-md border-2 transition-all duration-300 ${layout === side
                  ? 'border-blue-500 bg-blue-500/20 text-white'
                  : 'border-gray-600 hover:border-gray-400 text-gray-300'
                  }`}
              >
                {side === 'left' ? 'Left Side' : 'Right Side'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Material Category */}
      <div className="border-b border-gray-700 pb-4 mb-4">
        <button
          onClick={() =>
            setOpenCategory(openCategory === 'material' ? null : 'material')
          }
          className="flex items-center justify-between w-full text-left text-xl font-medium mb-2 cursor-pointer"
        >
          <span>Materials</span>
          {openCategory === 'material' ? <FaChevronDown /> : <FaChevronRight />}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ${openCategory === 'material' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex flex-col gap-6 mt-2">
            {renderSection('Cushions', 'cushions')}
            {renderSection('Back Cushions', 'backCushions')}
            {renderSection('Decorative Cushions', 'decorativeCushions')}
            {renderSection('Armrest', 'armrest')}
            {renderSection('Sofa Back', 'backSofa')}
          </div>
        </div>
      </div>

      {/* Interaction Points Category */}
      <div className="border-b border-gray-700 pb-4 mb-4">
        <button
          onClick={() =>
            setOpenCategory(openCategory === 'interaction' ? null : 'interaction')
          }
          className="flex items-center justify-between w-full text-left text-xl font-medium mb-2 cursor-pointer"
        >
          <span>Interaction Points</span>
          {openCategory === 'interaction' ? <FaChevronDown /> : <FaChevronRight />}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ${openCategory === 'interaction' ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <ul className="mt-2 space-y-2 text-gray-300">
            <li>• Cushion Lift</li>
            <li>• Recliner Trigger</li>
            <li>• Headrest Adjustment</li>
            <li>• Storage Compartment</li>
          </ul>
        </div>
      </div>

      {/* Antialiasing */}
      <div className="border-b border-gray-700 pb-4 mb-4">
        <button
          onClick={() =>
            setOpenCategory(openCategory === 'antialiasing' ? null : 'antialiasing')
          }
          className="flex items-center justify-between w-full text-left text-xl font-medium mb-2 cursor-pointer"
        >
          <span>Antialiasing</span>
          {openCategory === 'antialiasing' ? <FaChevronDown /> : <FaChevronRight />}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ${openCategory === 'antialiasing' ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >

          <div className="flex flex-col gap-3 mt-2">
            {['None', 'FXAA', 'SMAA',"SSAA", "TAA"].map((mode) => (
              <label
                key={mode}
                className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-md border-2 transition-all duration-300 ${aaMode === mode
                    ? 'border-blue-500 bg-blue-500/20 text-white'
                    : 'border-gray-600 hover:border-gray-400 text-gray-300'
                  }`}
              >
                <input
                  type="radio"
                  name="antialiasing"
                  value={mode}
                  checked={aaMode === mode}
                  onChange={() => setAaMode(mode)}
                  className="accent-blue-500 w-4 h-4"
                />
                <span>{mode}</span>
              </label>
            ))}
          </div>


        </div>
      </div>

    </div>
  )
}
