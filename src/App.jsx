import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //第一个状态：计数(你原来的)
  const [count, setCount] = useState(0)
 //第二个状态：控制第一个按钮的文字(新增)
 const[btnText,setBtnText]=useState('点击我！')
 //给第一个按钮写点击函数(新增)
 const handleBtnClick=()=>{
  if (btnText==='点击我！'){
    setBtnText('我被点了!')
  }else{
    setBtnText('点击我!')
  }
 }
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <h1>我的第一个按钮</h1>
        {/*给第一个按钮加onClick，绑定上面的函数*/ }
        <button onClick={handleBtnClick}>
          {btnText}{/*用状态值显示文字*/ }
        </button>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
