import './layout/Header.css';
import Regist from './component/Regist';
import Auction from './component/Auction';
import {Route, Routes} from "react-router-dom";
import Home from "./component/Home";
import Header from "./layout/Header";
import Login from "./component/Login";
import AuthHandler from "./auth/AuthHandler";

function App() {

  return (
    <Routes >
        <Route element={<Header/>}>
            <Route path={'/'} element={<Home/>}/>
            <Route path={'/auction/:num'} element={<Auction/>}/>
            <Route path={'/login'} element={<Login/>}/>
        </Route>

        
        {/* 아래는 페이지 진입시 권한이 필요한 라우터 입니다 AuthHandler 등록 */}
        <Route element={ <AuthHandler/> }>
            <Route path={'/regist'} element={<Regist/>}/>
        </Route>

    </Routes>
  );
}

export default App;
