import {Navigate, Outlet, useNavigate} from "react-router-dom";


function AuthHandler() {
    //권한이 필요한 컴포넌트 들을 감싸서 미리 권한을 확인하는 컴포넌트
    //토큰 검증
    const nav = useNavigate();
    let token = sessionStorage.getItem("token");
    if(token === null) { //토큰이 없는경우
        return <Navigate to={'/login'} replace={true}/>
    } else { //토큰이 있는 경우
        //서버로 토큰에 대한 유효성검사
        fetch("/api/v1/token/check", {
            method: "get",
            headers : {
                Authorization: `Bearer ${token}`
            }
        })
        .then( response => {
            if(response.status !== 200) { //토큰의 유효기간이 만료됨
                sessionStorage.removeItem("token");
                sessionStorage.removeItem("username");
                nav("/login"); //로그인페이지로
            }
        });
    }


    
    return <Outlet/>
}

export default AuthHandler;