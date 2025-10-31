import SofaLayout from './features/sofaLayout';
import SofaTextures from './features/sofaTextures';
import SofaInteractions from './features/sofaInteractions';
import SofaAntialiasing from './features/sofaAntialiasing';
import SideBarContextProvider from './context/sideBarContext';

export default function Sidebar() {

  return (
    <div className="h-full w-full bg-gray-900 text-white p-6 overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-6">Sofa Configurations</h2>

      <SideBarContextProvider>
        {/* Layout Category */}
        <SofaLayout />

        {/* Textures Category */}
        <SofaTextures />

        {/* Interaction Points Category */}
        <SofaInteractions />

        {/* Antialiasing */}
        {/* <SofaAntialiasing /> */}
      </SideBarContextProvider>

    </div>
  )
}
