
import {Fragment, useEffect, useState} from "react";
import {Link} from "react-router-dom";
import Lottie from "lottie-react"; //로티 애니메이션
import loadingAnim from '../anim/loading.json'; //애니메이션파일

function Home() {
    
    //1. useEffect에서 데이터 호출
    //2. 값을 저장할 state선언
    const [auction, setAuction] = useState([]); //목록 데이터
    const [pageState, setPageState] = useState({}); //페이지데이터
    const [searchKeyword, setSearchKeyword] = useState(''); //input검색 데이터
    const [searchType, setSearchType] = useState(''); //select검색 데이터
    const [loading, setLoading] = useState(true); //로딩중...

    useEffect( () => {
        fetchAuction(1); 
    }, [searchType]); //첫번째 마운트에 동작, 이후부터 searchType이 변경되면 동작

    const fetchAuction = async (page) => {
        const result = await fetch(`/api/v1/getAuction?page=${page}&amount=10&searchType=${searchType}&searchKeyword=${searchKeyword}`)
        .then( response => response.json() );

        //첫번째 페이지 일경우에는 전체 데이터를 저장, 그 이후 부터는 기존 데이터에 추가
        if(result.page === 1) {
            setAuction(result.data);
        } else {
            setAuction( prev => [...prev, ...result.data] );
        }

        //현재페이지 page, 전체게시글 수 total, 페이지 수: pageTotal
        setPageState( {page: result.page, total: result.total, pageTotal: result.pageTotal } ); //페이지정보
        
        //로딩state값을 false로 변경
        setTimeout( () => {
            setLoading(false);
        }, 500)

    } 


    //2. 더보기 기능
    const addAuction = () => {
        //현재 페이지의 다음페이지를 요청해서 가지고 옴
        const nextPage = pageState.page + 1;
        fetchAuction(nextPage);
        
    }

    //3. select태그, input검색태그 state로 관리하고 검색처리
    const handleSearch = () => {
        fetchAuction(1);
        setLoading(true); //로딩 true
    }

    //4. 로티 애니메이션으로 로딩화면
    //npm install lottie-react
    if(loading) {
        return <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: 'calc(100vh - 56px)'
                }}
            >
            <Lottie animationData={loadingAnim} style={{width: 200, height: 200}}/>
        </div>
    }


    return (
        <Fragment>
            <div className="flex justify-between mb-3">
                <input type="text"
                       placeholder="찾는 물품이 있으신가요?"
                       className="border w-full p-1 outline-none"
                       onChange={ e => setSearchKeyword(e.target.value) }
                       value={searchKeyword}
                />
                <button className="border-t border-b border-r p-1"
                        onClick={handleSearch}
                        >
                    🔍
                </button>
            </div>
            <div className="flex justify-between items-center sm:flex-row mb-3">
                <h3 className="text-md font-bold">❤️오늘의 당근❤️</h3>
                <select className="focus:outline-none bg-white h-1/2"
                        onChange={ e => setSearchType(e.target.value) }
                    >
                    <option value="all">전체보기</option>
                    <option value="before">완료된 당근</option>
                    <option value="after">덜익은 당근</option>
                </select>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {/* 여기가 반복되면 됩니다 */}
                {/*
                    이미지가 byte 타입으로 온경우
                    data:image/*;base64,데이터
                    형식으로 출력합니다.
                */}
                {/* 
                <div className="bg-white overflow-hidden">
                    <Link to={`/auction/1`}>
                        <img src={`/logo512.png`} alt="" className="w-full h-48 object-cover"/>
                        <div className="p-2 ">
                            <h2 className="text-sm mb-1">제목</h2>
                            <p className="text-sm text-gray-500 mb-1">완료여부: 🕒상태</p>
                            <p className="text-sm font-bold ">시작금액: 💸가격</p>
                        </div>
                    </Link>
                </div>
                */}

                {
                    auction.map( item => <div className="bg-white overflow-hidden" key={item.id}>
                    <Link to={`/auction/${item.id}`}>
                        <img src={`data:image/*;base64,${item.imageData}`} alt={item.title} className="w-full h-48 object-cover"/>
                        <div className="p-2 ">
                            <h2 className="text-sm mb-1">{item.title}</h2>
                            <p className="text-sm text-gray-500 mb-1">완료여부: 🕒상태: {item.status}</p>
                            <p className="text-sm font-bold ">시작금액: 💸가격: {item.price}</p>
                        </div>
                    </Link>
                </div>)
                }

            </div>
            <button className="my-6 p-3 bg-gray-100 font-bold w-full"
                    onClick={addAuction}
                    /* 현재 페이지가, 전체 페이지 수보다 커지면 true */
                    disabled={ pageState.page >= pageState.pageTotal }
                    >
                    {pageState.page >= pageState.pageTotal ? '더 이상 데이터가 없습니다' : '더보기'}
            </button>
        </Fragment>
    )

}

export default Home;