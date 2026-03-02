import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Mock login logic
    setTimeout(() => {
      setLoading(false);
      if (username === "umamusume" && password === "prettyderby") {
        setSuccess(true);
      } else {
        setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      }
    }, 1200);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-pink-100">
      <div className="w-full max-w-md p-8 bg-white rounded shadow-lg">
        <div className="flex flex-col items-center mb-6">
          <h1 className="text-2xl font-bold text-purple-700">
            เข้าสู่ระบบเกม
            <span className="mx-1">🐎</span>Uma <span className="mx-1">Musume</span>
          </h1>
        </div>
        {success ? (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-green-600 mb-4">เข้าสู่ระบบสำเร็จ!</h2>
            <p className="mb-4">ยินดีต้อนรับสู่โลกของ Uma Musume: Pretty Derby</p>
            <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-800" onClick={() => setSuccess(false)}>ออกจากระบบ</button>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-gray-700">ชื่อผู้ใช้</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-purple-400"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="กรอกชื่อผู้ใช้"
                autoComplete="username"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-gray-700">รหัสผ่าน</label>
              <input
                type="password"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-purple-400"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="กรอกรหัสผ่าน"
                autoComplete="current-password"
                required
              />
            </div>
            {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
            <button
              type="submit"
              className="w-full py-2 bg-purple-600 text-white rounded hover:bg-purple-800 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}