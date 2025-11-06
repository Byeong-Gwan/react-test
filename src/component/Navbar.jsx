import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/topbar.css";

const Navbar = ({ authenticate, userId, handleLogout }) => {
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState("");

    const onSearch = () => {
        const q = keyword.trim();
        if (!q) return;
        navigate(`/?q=${encodeURIComponent(q)}`);
    };

    const onKeyDown = (e) => {
        if (e.key === "Enter") {
            onSearch();
        }
    };

    return (
        <>
            {/* Top utility bar (white) */}
            <div className="utility-bar">
                <div className="utility-bar__inner">
                    <div className="utility-bar__left">코딩알려주는 누나 도서관</div>
                    <nav className="utility-bar__right">
                        <Link to="/" className="utility-link">메인</Link>
                        <Link to="/my" className="utility-link">나의 책</Link>
                        {authenticate ? (
                            <button className="utility-link utility-link--button" onClick={handleLogout}>로그아웃</button>
                        ) : (
                            <Link to="/login" className="utility-link">로그인</Link>
                        )}
                    </nav>
                </div>
            </div>

            {/* Main dark header */}
            <header className="top-header">
                <div className="top-header__inner">
                    <div className="top-header__title">코딩알려주는 누나 도서관</div>
                    <div className="top-header__search">
                        <input
                            className="top-header__input"
                            type="text"
                            placeholder="책 제목이나 작가를 검색하세요"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            onKeyDown={onKeyDown}
                        />
                        <button className="top-header__button" onClick={onSearch}>검색</button>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navbar;