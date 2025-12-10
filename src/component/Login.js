import { useRef } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    /*
    //실습
    //1. 로그인 버튼을 누르면, 사용자가 입력한 데이터를 서버로 전송합니다.
    //2. 사용자가 입력하는 값은 state로 관리하지말고 useRef로 사용해보세요.
    //요청주소: http://localhost:8282/api/oauth/loginSimulator
    //방식: post
    //데이터는 let formData = new URLSearchParams() 에 폼데이터를 담아서 보내면 됩니다.
    //로그인 성공시 usename을 얻을 수 있습니다.
    */

    const nav = useNavigate();
    const idRef = useRef(null);
    const pwRef = useRef(null);

    const handleLogin = async (e) => {
        e.preventDefault(); //기존이벤트 중단

        let formData = new URLSearchParams();
        formData.append("id", idRef.current.value );
        formData.append("pw", pwRef.current.value );

        const response = await fetch("http://localhost:8282/api/oauth/loginSimulator", {
            method: "post",
            headers: {
                //컨텐츠타입
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: formData
        })

        if(response.status === 401) {
            alert("아이디 비밀번호를 확인하세요");
        } else {
            const data = await response.json();
            //클라이언트 저장소 localStorage, redux store
            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("username", data.username);
            nav("/"); //로그인 이후 홈으로
        }


    }


    return (
        <div className="flex items-center justify-center" style={{height: "calc(100vh - 130px)"}}>
            <div className="w-full max-w-md bg-white p-6 ">
                <h2 className="text-2xl font-bold mb-6 text-center">로그인</h2>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            이메일
                        </label>
                        <input
                            type="email"
                            placeholder="example@email.com"
                            className="w-full px-4 py-2 border border-gray-300 outline-none"
                            ref={idRef}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            비밀번호
                        </label>
                        <input
                            type="password"
                            placeholder="비밀번호"
                            className="w-full px-4 py-2 border border-gray-300 outline-none"
                            ref={pwRef}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
                        onClick={handleLogin}
                        >
                        로그인
                    </button>
                </form>
                <p className="mt-4 text-center text-sm text-gray-500">
                    계정이 없으신가요? <span className="text-blue-500 underline">회원가입</span>
                </p>
            </div>
        </div>
    )
}

export default Login;