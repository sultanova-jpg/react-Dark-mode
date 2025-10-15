import { useState } from "react"

const Navbar = () => {
    let [isDark, setIsDark] = useState(false)
    function change(){
        document.documentElement.classList.toggle("dark")
        setIsDark(!isDark)
    }
  return (
    <div className="bg-white dark:bg-gray-800
     text-black dark:text-white">
        <h1>Logo</h1>
        <button 
        className="border-2 border-black py-2 px-4" 
        onClick={change}>
            {isDark ?  "Light Mode": "Dark Mode"}
            </button>
    </div>
  )
}

export default Navbar