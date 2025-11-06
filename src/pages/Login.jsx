import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/login.css'

const Login = ({ setAuthenticate, setUserId }) => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    // 아주 단순한 동작: 로그인 처리 후 홈으로 이동
    if (setAuthenticate) setAuthenticate(true)
    if (setUserId) setUserId(email)
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">환영합니다</h1>
        <form onSubmit={onSubmit}>
          <input
            className="login-input"
            type="email"
            placeholder="이메일 주소"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="login-input"
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="login-help">비밀번호를 잊으셨나요?</div>
          <button className="login-button" type="submit">로그인</button>
        </form>

        <div className="login-footer">
          계정이 없으신가요? <span className="signup-link">회원가입</span>
        </div>
      </div>
    </div>
  )
}

export default Login