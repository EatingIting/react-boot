import {Fragment, useEffect, useRef, useState} from "react";
import SockJS from "sockjs-client";

function Chat({room}) {
    //step.1 strict모드 해제
    //npm install sockjs-client

    const socketRef = useRef(null); //클라이언트 소켓 관리
    const [message, setMessage] = useState(''); //인풋값 관리
    const [messageList, setMessageList] = useState(''); //서버에서 응답받은 메시지

    //페이지 로딩되고 1번 실행
    useEffect( () => {
        //토큰값 얻음
        const token = sessionStorage.getItem("token");

        //서버에서 /api/chat 요청 설정
        const socket = new SockJS(`http://localhost:8181/api/chat?room=${room}&token=${token}`);
        //socket 객체를 ref에 저장
        socketRef.current = socket;

        //연결시 실행
        socket.onopen = (e) => {
          console.log(`소켓 연결 성공 : ${socket}`);
        };

        //연결해제시 실행
        socket.onclose = (e) => {
          console.log(`소켓 해제`, e);
        };
        //메시지를 받으면 동작
        socket.onmessage = (e) => {
        //   console.log(e.data); //메시지
          const payload = JSON.parse(e.data);
          setMessageList(payload.msg);
        };

        //이 컴포넌트가 unmount가 될 때 실행됨 -> 서버의 close메서드 실행됨
        return () => {
            socketRef.current.close();
            socketRef.current = null;
        }

    }, []); //페이지 로딩되고 1번 실행

    const sendMessage = () => {
        //서버로 메시지 전송
        if(socketRef && message) {
          socketRef.current.send(message);
          setMessage('');
        }

    }

    const sendMessageEnter = (e) => {
        if(e.key === 'Enter') {
            sendMessage();
        }
    }

    return (
        <Fragment>
            <div className="text-center">
                <p className="text-sm font-extrabold tracking-wide border-t border-b p-2"
                   style={{color: "#FF6600"}}
                    >
                    지금 바로 의견을 공유해 보세요.
                </p>
            </div>

            {/* 하단: 채팅 영역 */}
            <div className="flex-1 flex flex-col bg-white  shadow-inner">
                {/* 채팅 메시지 리스트 */}
                <div className="flex flex-col h-96 overflow-y-auto p-4 space-y-2 border-l border-r border-t">

                        <div className="text-sm bg-blue-500 text-white rounded-xl p-2 self-end w-fit max-w-[80%]"
                             >
                            {messageList}
                        </div>

                </div>

                {/* 채팅 입력창 */}
                <div className="p-2 flex items-center gap-2 border">
                    <input
                        type="text"
                        placeholder="메시지를 입력하세요"
                        className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                        onChange={ e => setMessage(e.target.value)  }
                        value={message}
                        onKeyUp={sendMessageEnter} />
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
                            onClick={sendMessage}>
                        전송
                    </button>
                </div>
            </div>
        </Fragment>
    )
}

export default Chat;