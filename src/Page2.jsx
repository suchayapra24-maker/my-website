import { useState } from "react";

export default function Page2()
{
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow text-center">
      <h1 className="mb-4 text-3xl font-bold text-purple-700">ข้อมูลอ้างอิง Uma Musume</h1>
          {/* ไม่มีรูปภาพ */}
      <div className="mb-6 text-left mx-auto inline-block">
        <h2 className="text-xl font-semibold text-purple-600 mb-2">แหล่งข้อมูลอ้างอิง</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>
            <a href="https://umamusume.com/characters/" target="_blank" rel="noopener noreferrer" className="text-purple-700 underline hover:text-purple-900">
              Uma Musume Official Characters (Global)
            </a>
          </li>
          <li>
            <a href="https://umamusume.fandom.com/wiki/Uma_Musume_Pretty_Derby_Wiki" target="_blank" rel="noopener noreferrer" className="text-purple-700 underline hover:text-purple-900">
              Uma Musume Fandom Wiki
            </a>
          </li>
          <li>
            <a href="https://cygames.co.jp/" target="_blank" rel="noopener noreferrer" className="text-purple-700 underline hover:text-purple-900">
              Cygames Official Website
            </a>
          </li>
        </ul>
      </div>
      <div className="mb-4 text-sm text-gray-500">
        <span className="font-semibold">เครดิต:</span> ข้อมูลและรูปภาพจากเว็บไซต์หลัก, Fandom Wiki และ Cygames
      </div>
    </div>
  );
}