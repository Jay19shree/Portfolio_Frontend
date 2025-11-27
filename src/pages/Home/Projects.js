import React from 'react'
import SectionTitle from '../../components/SectionTitle'
import { useSelector } from 'react-redux';

function Projects() {
    const [selectedItemIndex, setSelectedItemIndex]= React.useState(0);
         const {portfolioData}= useSelector((state) => state.root)
             const {projects} = portfolioData;
  return (
    <div>

        <SectionTitle title="Projects"/>
         <div className='flex bg-primary py-10 gap-20 sm:flex-col mx-32 sm:mx-5'>
                    <div className='flex flex-col gap-10 border-l-2 border-[#135e4c82] w-1/3 sm:flex-row sm:overflow-x-scroll sm:w-full'>
                        {projects.map((projects , index) => (
                        <div 
                        onClick={() =>{
                            setSelectedItemIndex(index);
                        }}
                        className='cursor-pointer'
                        >
                            <h1 className={`text-xl px-5
                            ${
                            selectedItemIndex===index 
                            ? 'text-tertiary border-tertiary border-l-4 -ml-[3px] bg-[#1a7f5a38] py-3' 
                            : 'text-white'
                            }`}>
                                {projects.title}</h1>
                         </div>
                        ))
        
                        }
        
                    </div>

                   <div className='flex items-center justify-center gap-10 sm:flex-col'>
                    <img src={projects[selectedItemIndex].image} alt='' className='h-60 w-72'/>
                     <div className='flex flex-col gap-5'>
                       <h1 className='text-secondary text-xl'>{projects[selectedItemIndex].title}</h1>
                        {/* <h1 className='text-tertiary text-2xl'>{projects[selectedItemIndex].company}</h1> */}
                        <p className='text-white'>{projects[selectedItemIndex].description}</p>
                        <p className='text-white'>bhgfgg vgfsgf cgfdrdcf cgfdrgf cvzdaDs hhjuhjhvgf ghdvcbvhdfgcbcgfdc
                        </p>
        
        
                    </div>
                   </div>
                </div>
    </div>
  )
}

export default Projects