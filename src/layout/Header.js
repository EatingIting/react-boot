import {useState} from "react";
import {Link, Outlet} from "react-router-dom";

function Header() {

    /* **슬라이드 메뉴** */
    const [isOpen, setIsOpen] = useState(false);

    return(
        <div className="layout">
            {/* 사이드 메뉴 */}
            <div className={`side-drawer ${isOpen ? 'open' : ''}`}>
                <div className="side-drawer-header">
                    <span>📂 메뉴</span>
                    <div onClick={() => setIsOpen(false)}>✕</div>
                </div>
                <ul className="side-drawer-list">
                    <li><Link to={'/'} onClick={() => setIsOpen(false)}>홈</Link></li>
                    <li><Link to={'/login'} onClick={() => setIsOpen(false)}>로그인</Link></li>
                    <li><Link to={'/'} onClick={() => setIsOpen(false)}>설정(기능없음)</Link></li>
                </ul>
            </div>
            {/* 상단 바 */}
            <div className="header">
                <div className="toggle" onClick={() => setIsOpen(!isOpen) }>📌</div>
                <strong>Coding404</strong>
                <div></div>
            </div>

            {/* 본문 */}
            <div className="content" >
                <Outlet/>
            </div>


            {/* 하단 네비게이션 */}

            <div className="bottom-nav">
                <li><Link to={'/'}>준비중</Link></li>
                <li><Link to={'/'}>홈</Link></li>
                <li><Link to={'/regist'}>당근등록</Link></li>
            </div>

        </div>
    )
}

export default Header;