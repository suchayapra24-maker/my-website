import { useState } from "react";

export default function Page1()
{
  const horses = [
        {
          name: "Nice Nature",
          icon: "🍀",
          image: "/Nice Nature.webp",
          description: "Nice Nature เป็นม้าที่มีบุคลิกใจดีและเป็นเพื่อนที่ดีของทุกคน.",
          animeInfo: [
            "ตัวละครสนับสนุนในซีซัน 1-2",
            "มีบทบาทสำคัญในการให้กำลังใจเพื่อน ๆ"
          ],
          realInfo: [
            "วันเกิด: 13 พฤษภาคม 1988",
            "ช่วงดำเนินการแข่ง: 1991-1995",
            "ผลงาน: อันดับ 3 ใน Arima Kinen สามปีติดต่อกัน เป็นที่รักของแฟนๆ",
            "เกษียณ: เกษียณจากวัยเจริญเติบโต"
          ]
        },
        {
          name: "Kitasan Black",
          icon: "⚫",
          image: "https://static.wikia.nocookie.net/umamusume/images/7/86/Kitasan_Black_Anime_S3.png",
          description: "Kitasan Black เป็นตัวเอกในซีซัน 3 มีความมุ่งมั่นและไม่ยอมแพ้.",
          animeInfo: [
            "ตัวเอกในซีซัน 3",
            "มีความฝันอยากเป็นม้าแข่งที่ดีที่สุด"
          ],
          realInfo: [
            "วันเกิด: 25 มีนาคม 2012",
            "ช่วงดำเนินการแข่ง: 2014-2017",
            "ผลงาน: Japan Cup, Tenno Sho, Arima Kinen - ชนะรายการสำคัญнеобходимй",
            "เกษียณ: เกษียณเพื่อสุขภาพ ได้รับรางวัล Horse of the Year 2016, 2017"
          ]
        },
        {
          name: "Satono Diamond",
          icon: "💎",
          image: "https://static.wikia.nocookie.net/umamusume/images/7/87/Satono_Diamond_Anime_S3.png",
          description: "Satono Diamond เป็นเพื่อนสนิทของ Kitasan Black ในซีซัน 3.",
          animeInfo: [
            "ตัวละครสำคัญในซีซัน 3",
            "มีความสัมพันธ์ใกล้ชิดกับ Kitasan Black"
          ],
          realInfo: [
            "วันเกิด: 12 เมษายน 2013",
            "ช่วงดำเนินการแข่ง: 2015-2018",
            "ผลงาน: ชนะ Kikuka Sho และ Arima Kinen ปี 2016, Japan Cup",
            "เกษียณ: เกษียณด้วยสุขภาพในปี 2018"
          ]
        },
        {
          name: "Daiwa Scarlet",
          icon: "🌹",
          image: "https://static.wikia.nocookie.net/umamusume/images/7/88/Daiwa_Scarlet_Anime_S1.png",
          description: "Daiwa Scarlet เป็นม้าที่มีความมั่นใจและมีบุคลิกสดใส.",
          animeInfo: [
            "ตัวละครสำคัญในซีซัน 1",
            "มีการแข่งขันกับ Vodka"
          ],
          realInfo: [
            "วันเกิด: 5 พฤษภาคม 2004",
            "ช่วงดำเนินการแข่ง: 2006-2009",
            "ผลงาน: ชนะ Oka Sho, Queen Elizabeth II Cup, Arima Kinen และรายการสำคัญอื่นๆ",
            "เกษียณ: เกษียณจากการแข่งโดยสมควร"
          ]
        },
        {
          name: "Vodka",
          icon: "🥃",
          image: "https://static.wikia.nocookie.net/umamusume/images/7/89/Vodka_Anime_S1.png",
          description: "Vodka เป็นม้าที่มีความแข็งแกร่งและเป็นคู่แข่งของ Daiwa Scarlet.",
          animeInfo: [
            "ตัวละครสำคัญในซีซัน 1",
            "มีการแข่งขันกับ Daiwa Scarlet"
          ],
          realInfo: [
            "วันเกิด: 4 เมษายน 2004",
            "ช่วงดำเนินการแข่ง: 2006-2010",
            "ผลงาน: ชนะ Tokyo Yushun (Japanese Derby) ปี 2007 - ม้าแข่งหญิงคนแรกในรอบ 64 ปี",
            "เกษียณ: เกษียณในปี 2010 หลังจากอาการบาดเจ็บ"
          ]
        },
        {
          name: "T.M. Opera O",
          icon: "🎭",
          image: "https://static.wikia.nocookie.net/umamusume/images/7/8a/T.M._Opera_O_Anime_S2.png",
          description: "T.M. Opera O เป็นม้าที่มีบุคลิกโดดเด่นและรักการแสดง.",
          animeInfo: [
            "ตัวละครสำคัญในซีซัน 2",
            "มีบุคลิกสนุกสนานและรักการแสดง"
          ],
          realInfo: [
            "วันเกิด: 1 พฤษภาคม 1996",
            "ช่วงดำเนินการแข่ง: 1998-2001",
            "ผลงาน: ชนะ Tenno Sho (Spring & Autumn), Japan Cup, Arima Kinen ปี 2000",
            "เกษียณ: ได้รับ Horse of the Year ปี 2000 เกษียณสลัวสำเร็จเต้มหัวใจในปี 2001"
          ]
        },
    {
      name: "Special Week",
      icon: "🐎",
      image: "https://static.wikia.nocookie.net/umamusume/images/2/2c/Special_Week_Anime_S1.png",
      description: "Special Week เป็นม้าแข่งชื่อดังของญี่ปุ่น มีบุคลิกสดใสและเป็นตัวเอกในอนิเมะ Uma Musume: Pretty Derby.",
      animeInfo: [
        "ตัวเอกของอนิเมะ Uma Musume: Pretty Derby ซีซัน 1",
        "มีความฝันอยากชนะ Japan Derby ตามคำสัญญากับแม่"
      ],
      realInfo: [
        "วันเกิด: 7 เมษายน 1995",
        "ช่วงดำเนินการแข่ง: 1997-2000",
        "ผลงาน: ชนะ Japan Derby ปี 1998, การแข่งสำคัญหลายรายการ",
        "เกษียณ: เกษียณเมื่อสิ้นปี 2000 เพื่อปรับปรุงสัขตรรมเชื้อสาย"
      ]
    },
    {
      name: "Silence Suzuka",
      icon: "🏇",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7a/Silence_Suzuka_Anime_S1.png",
      description: "Silence Suzuka เป็นม้าแข่งที่มีความเร็วสูงและเป็นที่รักของแฟน ๆ Uma Musume.",
      animeInfo: [
        "ตัวละครสำคัญในซีซัน 1",
        "มีความเร็วสูงและเป็นแรงบันดาลใจให้ Special Week"
      ],
      realInfo: [
        "วันเกิด: 15 มีนาคม 1993",
        "ช่วงดำเนินการแข่ง: 1995-1998",
        "ผลงาน: ชนะการแข่งสำคัญหลายรายการ เป็นหนึ่งในม้าแข่งยิ่งใหญ่สุด",
        "สาเหตุสิ้นสุด: เสียชีวิตจากอุบัติเหตุขณะวิ่งแข่ง Arima Kinen ปี 1998 ในแทร็กสุดท้าย"
      ]
    },
    {
      name: "Tokai Teio",
      icon: "🐴",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7b/Tokai_Teio_Anime_S1.png",
      description: "Tokai Teio มีความมุ่งมั่นและไม่ยอมแพ้ เป็นหนึ่งในตัวละครยอดนิยมของซีรีส์.",
      animeInfo: [
        "ตัวเอกในซีซัน 2",
        "มีความฝันอยากชนะการแข่งขันและกลับมาหลังบาดเจ็บ"
      ],
      realInfo: [
        "วันเกิด: 4 กุมภาพันธ์ 1988",
        "ช่วงดำเนินการแข่ง: 1990-1998",
        "ผลงาน: ชนะ Japan Cup ปี 1992, การแข่งสำคัญหลายรายการ",
        "สาเหตุสิ้นสุด: ประสบอุบัติเหตุขณะแข่งแต่กลับมาแข่งต่อ เกษียณในปี 1998"
      ]
    },
    {
      name: "Mejiro McQueen",
      icon: "👑",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7c/Mejiro_McQueen_Anime_S1.png",
      description: "Mejiro McQueen เป็นม้าที่มีความสง่างามและมีสายเลือดดี เป็นตัวละครที่มีความภาคภูมิใจในตระกูลของตน.",
      animeInfo: [
        "ตัวละครสำคัญในซีซัน 2",
        "เป็นญาติของ Tokai Teio และมีความสัมพันธ์ใกล้ชิด"
      ],
      realInfo: [
        "วันเกิด: 22 เมษายน 1987",
        "ช่วงดำเนินการแข่ง: 1989-1995",
        "ผลงาน: ชนะ Tenno Sho (Spring) สองครั้ง, การแข่งสำคัญหลายรายการ",
        "เกษียณ: เกษียณในปี 1995 หลังจากอาการบาดเจ็บหลายครั้ง"
      ]
    },
    {
      name: "Gold Ship",
      icon: "⭐",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7d/Gold_Ship_Anime_S1.png",
      description: "Gold Ship มีบุคลิกตลกและแปลก เป็นที่จดจำในความสนุกสนานและความแสบของเธอ.",
      animeInfo: [
        "ตัวละครสายฮาและสร้างสีสันในทุกซีซัน",
        "มีความสัมพันธ์กับ Mejiro McQueen"
      ],
      realInfo: [
        "วันเกิด: 18 เมษายน 2008",
        "ช่วงดำเนินการแข่ง: 2010-2017",
        "ผลงาน: ชนะการแข่งสำคัญหลายรายการ เป็นม้าแข่งหญิงสำคัญ",
        "เกษียณ: เกษียณในปี 2017"
      ]
    },
    {
      name: "Rice Shower",
      icon: "🌾",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7e/Rice_Shower_Anime_S1.png",
      description: "Rice Shower เป็นม้าที่มีความขี้อายและจริงจัง มีความพยายามในการพิสูจน์ตัวเอง.",
      animeInfo: [
        "ตัวละครสำคัญในซีซัน 1",
        "มีความพยายามและมั่นใจในการแข่งขัน"
      ],
      realInfo: [
        "วันเกิด: 13 มีนาคม 1992",
        "ช่วงดำเนินการแข่ง: 1994-1999",
        "ผลงาน: ชนะรายการสำคัญและมีความสูงตัวที่น้อยกว่าปกติ",
        "เกษียณ: เกษียณในปี 1999"
      ]
    },
    {
      name: "Narita Brian",
      icon: "🦄",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/7f/Narita_Brian_Anime_S1.png",
      description: "Narita Brian มีความแข็งแกร่งและเป็นม้าที่มีความสามารถสูงในสนามแข่ง.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 1",
        "มีความแข็งแกร่งและความสามารถในการแข่ง"
      ],
      realInfo: [
        "วันเกิด: 2 พฤษภาคม 1991",
        "ช่วงดำเนินการแข่ง: 1993-2000",
        "ผลงาน: ชนะ Japan Cup และรายการใหญ่อื่น ๆ",
        "เกษียณ: เกษียณในปี 2000"
      ]
    },
    {
      name: "Taiki Shuttle",
      icon: "✈️",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/80/Taiki_Shuttle_Anime_S1.png",
      description: "Taiki Shuttle มีบุคลิกสดใสและเป็นกันเอง เป็นม้าที่มีความเร็วสูง.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 1",
        "มีบุคลิกสดใสและเป็นเพื่อนกันเอง"
      ],
      realInfo: [
        "วันเกิด: 26 เมษายน 1998",
        "ช่วงดำเนินการแข่ง: 2000-2005",
        "ผลงาน: ชนะการแข่งหลายรายการ",
        "เกษียณ: เกษียณจากการแข่งโดยหนี่"
      ]
    },
    {
      name: "Haru Urara",
      icon: "🌸",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/81/Haru_Urara_Anime_S1.png",
      description: "Haru Urara เป็นม้าที่มีความพยายามและไม่ยอมแพ้ แม้จะไม่เคยชนะในการแข่งจริง.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 1",
        "มีความพยายามเลิกน้อยแต่ไม่ยอมแพ้"
      ],
      realInfo: [
        "วันเกิด: 15 พฤษภาคม 1999",
        "ช่วงดำเนินการแข่ง: 2001-2005",
        "ผลงาน: ไม่เคยชนะรายการใหญ่ แม่เป็นที่รักของสาวกความพยายาม",
        "เกษียณ: เกษียณในปี 2005"
      ]
    },
    {
      name: "Winning Ticket",
      icon: "🎫",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/82/Winning_Ticket_Anime_S1.png",
      description: "Winning Ticket มีความมุ่งมั่นและเป็นเพื่อนที่ดีของ Tokai Teio.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 2",
        "เป็นเพื่อนสนิทของ Tokai Teio"
      ],
      realInfo: [
        "วันเกิด: 27 พฤษภาคม 1994",
        "ช่วงดำเนินการแข่ง: 1996-2003",
        "ผลงาน: ไม่เคยชนะใหญ่ แม่มีทำให้สีสันในเรื่อง",
        "เกษียณ: เกษียณในปี 2003"
      ]
    },
    {
      name: "Biwa Hayahide",
      icon: "📚",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/83/Biwa_Hayahide_Anime_S1.png",
      description: "Biwa Hayahide เป็นม้าที่ฉลาดและมีความรู้ เป็นตัวละครที่รักการอ่าน.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 1",
        "เป็นนักเรียนที่ฉลาดและรักการอ่าน"
      ],
      realInfo: [
        "วันเกิด: 13 พฤษภาคม 1990",
        "ช่วงดำเนินการแข่ง: 1992-1997",
        "ผลงาน: ชนะรายการแข่งและมีผลงานดีในช่วงเวลา",
        "เกษียณ: เกษียณในปี 1997"
      ]
    },
    {
      name: "Seiun Sky",
      icon: "☁️",
      image: "https://static.wikia.nocookie.net/umamusume/images/7/84/Seiun_Sky_Anime_S1.png",
      description: "Seiun Sky มีบุคลิกขี้เล่นและชอบแกล้งเพื่อน ๆ.",
      animeInfo: [
        "ตัวละครสนับสนุนในซีซัน 1",
        "มีบุคลิกขี้เล่นและชอบสร้างปัญหา"
      ],
      realInfo: [
        "วันเกิด: 24 เมษายน 1995",
        "ช่วงดำเนินการแข่ง: 1997-2004",
        "ผลงาน: ชนะรายการแข่งระดับ Group race หลายรายการ",
        "เกษียณ: เกษียณในปี 2004"
      ]
    },
    {
      name: "Symboli Rudolf",
      icon: "🦌",
      image: "https://static.wikia.nocookie.net/umamusume/images/6/65/Symboli_Rudolf_Anime.png",
      description: "Symboli Rudolf เป็นม้าแข่งที่มีความสง่างามและเป็นคู่ในการแข่งขันระดับสูง.",
      animeInfo: [
        "ตัวละครในซีซัน 2",
        "เป็นม้าแข่งที่เก่งและมีความสามารถสูง"
      ],
      realInfo: [
        "วันเกิด: 14 กันยายน 1986",
        "ช่วงดำเนินการแข่ง: 1988-1996",
        "ผลงาน: ชนะ Japan Derby ปี 1989 และรายการสำคัญหลายรายการ",
        "เกษียณ: เกษียณในปี 1996 หลังจากการแข่งที่มีตัวปัญหา"
      ]
    },
    {
      name: "El Condor Pasa",
      icon: "🦅",
      image: "https://static.wikia.nocookie.net/umamusume/images/2/22/El_Condor_Pasa_Anime.png",
      description: "El Condor Pasa เป็นม้าแข่งต่างชาติที่มาจากสายพัฒนาต่างประเทศ.",
      animeInfo: [
        "ตัวละครในซีซัน 2",
        "เป็นม้าแข่งจากต่างประเทศที่มีความสามารถสูง"
      ],
      realInfo: [
        "วันเกิด: 18 มาร์ช 1993",
        "ช่วงดำเนินการแข่ง: 1995-2003",
        "ผลงาน: ชนะรายการใหญ่หลายรายการ เป็นคู่แข่งที่แข็งของม้าญี่ปุ่น",
        "เกษียณ: เกษียณในปี 2003"
      ]
    },
    {
      name: "Agnes Digital",
      icon: "📱",
      image: "https://static.wikia.nocookie.net/umamusume/images/5/55/Agnes_Digital_Anime.png",
      description: "Agnes Digital เป็นม้าแข่งหญิงที่มีความมั่นใจ และบุคลิกกล้าหาญ.",
      animeInfo: [
        "ตัวละครในซีซัน 1-2",
        "มีบุคลิกมั่นใจและมีประสิทธิภาพในการแข่งขัน"
      ],
      realInfo: [
        "วันเกิด: 29 มีนาคม 1995",
        "ช่วงดำเนินการแข่ง: 1997-2003",
        "ผลงาน: ชนะรายการสำคัญหลายรายการ เป็นหนึ่งในม้าแข่งหญิงที่มีชื่อเสียง",
        "เกษียณ: เกษียณในปี 2003"
      ]
    },
    {
      name: "Fine Motion",
      icon: "💫",
      image: "https://static.wikia.nocookie.net/umamusume/images/8/88/Fine_Motion_Anime.png",
      description: "Fine Motion เป็นม้าแข่งที่มีการทำงานที่ลื่นไหลและมีความสัมพันธ์กับม้าอื่น ๆ.",
      animeInfo: [
        "ตัวละครในซีซัน 1-2",
        "มีบุคลิกที่เป็นมิตรและเป็นเพื่อนที่ดี"
      ],
      realInfo: [
        "วันเกิด: 8 เมษายน 1996",
        "ช่วงดำเนินการแข่ง: 1998-2005",
        "ผลงาน: ชนะรายการสำคัญและมีผลงานดีในการแข่งขัน",
        "เกษียณ: เกษียณในปี 2005 หลังจากการแข่งสุดท้าย"
      ]
    },
    {
      name: "Grass Wonder",
      icon: "🌿",
      image: "https://static.wikia.nocookie.net/umamusume/images/c/cc/Grass_Wonder_Anime.png",
      description: "Grass Wonder เป็นม้าแข่งที่มีความสามารถในการแข่งบนหญ้าแข่งที่ดี.",
      animeInfo: [
        "ตัวละครในซีซัน 2",
        "มีความสามารถพิเศษในการแข่งบนสนามหญ้า"
      ],
      realInfo: [
        "วันเกิด: 24 ตุลาคม 1994",
        "ช่วงดำเนินการแข่ง: 1996-2004",
        "ผลงาน: ชนะรายการสำคัญและมีความสามารถสูงในการแข่งบนหญ้า",
        "เกษียณ: เกษียณในปี 2004"
      ]
    },
    {
      name: "Yukino Bijin",
      icon: "🌸",
      image: "https://static.wikia.nocookie.net/umamusume/images/9/99/Yukino_Bijin_Anime.png",
      description: "Yukino Bijin เป็นม้าแข่งที่มีความสง่างามและปรานีต.",
      animeInfo: [
        "ตัวละครในซีซัน 1",
        "มีบุคลิกสง่างามและมีความเรียบร้อย"
      ],
      realInfo: [
        "วันเกิด: 5 มีนาคม 1991",
        "ช่วงดำเนินการแข่ง: 1993-1999",
        "ผลงาน: ชนะรายการสำคัญ เป็นหนึ่งในม้าแข่งที่มีฟอร์มดีในช่วงเวลานั้น",
        "เกษียณ: เกษียณในปี 1999"
      ]
    }
  ];

  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {view === 'list' && (
        <>
          <h1 className="mb-6 text-3xl font-bold text-purple-700">เลือกม้าเพื่อดูประวัติ</h1>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {horses.map((horse, idx) => (
              <button
                key={horse.name}
                className="flex flex-col items-center p-4 bg-white rounded shadow hover:bg-purple-100 border-2 border-transparent"
                onClick={() => { setSelected(idx); setView('detail'); }}
              >
                <span className="text-3xl mb-1">{horse.icon}</span>
                <span className="font-semibold text-lg text-purple-700">{horse.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {view === 'detail' && selected !== null && (
        <div className="p-6 bg-white rounded shadow text-center">
          <button className="mb-4 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-800" onClick={() => setView('list')}>← กลับ</button>
          <h2 className="text-2xl font-bold text-purple-700 mb-2">{horses[selected].name} <span className="text-xl">{horses[selected].icon}</span></h2>
          <p className="text-gray-700 text-lg mb-2">{horses[selected].description}</p>
          <div className="text-left mx-auto inline-block mb-2">
            <span className="font-semibold text-purple-600">ข้อมูลจากอนิเมะ:</span>
            <ul className="list-disc pl-6 text-gray-700 text-sm">
              {horses[selected].animeInfo && horses[selected].animeInfo.map((info, idx) => (
                <li key={idx}>{info}</li>
              ))}
            </ul>
          </div>
          <div className="text-left mx-auto inline-block">
            <span className="font-semibold text-purple-600">ข้อมูลม้าแข่งจริง:</span>
            <ul className="list-disc pl-6 text-gray-700 text-sm">
              {horses[selected].realInfo && horses[selected].realInfo.map((info, idx) => (
                <li key={idx}>{info}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}