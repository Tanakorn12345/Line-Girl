"use client";

import Navbar from "../components/Navbar";
import { Instagram } from "lucide-react";

export default function AboutUs() {
    const teamMembers = [
        {
            surname: "ทิพย์วารีรัตนะ",
            firstName: "ธนกร",
            roleDescription: "ตำแหน่ง: ผู้ดูแลระบบ",
            instagramHandle: "bbank_16",
            instagramUrl: "https://www.instagram.com/bbank_16?igsh=MTJiZmFvdW9iZjZxZQ==",
            imgPlaceholderUrl: "https://img.freepik.com/free-photo/3d-cartoon-character_23-2151021986.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
            surname: "จิรานันทวงศ์",
            firstName: "พิมพ์วิภา",
            roleDescription: "ตำแหน่ง: UX/UI",
            instagramHandle: "_aapptk_",
            instagramUrl: "https://www.instagram.com/_aapptk_?igsh=YWp4MjFrNzc5Z3U2",
            imgPlaceholderUrl: "https://img.freepik.com/free-photo/cute-ai-generated-cartoon-bunny_23-2150288872.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
            surname: "บุรีมาต",
            firstName: "จิดาภา",
            roleDescription: "ตำแหน่ง: นักพัฒนา",
            instagramHandle: "drrrrx__",
            instagramUrl: "https://www.instagram.com/drrrrx__?igsh=Y2NwZHQwOTQ1YjRp",
            imgPlaceholderUrl: "https://img.freepik.com/free-photo/adorable-mushroom-illustration_23-2151700697.jpg?semt=ais_hybrid&w=740&q=80",
        },
        {
            surname: "แก้วชิงดวง",
            firstName: "อัญมณี",
            roleDescription: "ตำแหน่ง: UX/UI",
            instagramHandle: "baeyemrn",
            instagramUrl: "https://www.instagram.com/baeyemrn?igsh=MTU5dHpueXdwaWdkcQ==",
            imgPlaceholderUrl: "https://easydrawingguides.com/wp-content/uploads/2024/06/how-to-draw-an-easy-spider-man-featured-image-1200.png",
        },
    ];

    return (
        <div className="bg-white">
            
            {/* NAVBAR */}
            <Navbar />

            {/* TEAM HEADER */}
            <header className="text-center py-16">
                <h1 className="text-5xl font-extrabold">LINEGIRL TEAM</h1>
            </header>

            {/* TEAM SECTION */}
            <section className="max-w-6xl mx-auto px-4 pb-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 place-items-center">

                    {teamMembers.map((member, index) => (
                        <article
                            key={index}
                            className="member-card bg-emerald-100/50 border-emerald-400 border p-6 rounded-2xl text-center max-w-xs transition"
                        >
                            {/* Photo */}
                            <div className="w-48 h-48 overflow-hidden rounded-xl border border-emerald-500 mx-auto">
                                <img
                                    src={member.imgPlaceholderUrl}
                                    alt={member.firstName}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Text */}
                            <div className="mt-4 space-y-1 text-[17px]">
                                <p>ชื่อ: {member.firstName}</p>
                                <p>นามสกุล: {member.surname}</p>
                                <p>{member.roleDescription}</p>
                            </div>

                            {/* Instagram */}
                            <a
                                href={member.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 text-pink-500 font-semibold mt-3 hover:text-pink-600"
                            >
                                <Instagram size={18} /> @{member.instagramHandle}
                            </a>
                        </article>
                    ))}

                </div>
            </section>


            <section className="w-3/4 mx-auto mt-10 p-6 pb-20">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

    {/* LEFT SIDE - TITLE (center vertically) */}
    <div className="flex items-center justify-start">
      <h1 className="font-bold text-5xl">INTRODUCE</h1>
    </div>

    {/* RIGHT SIDE - TEXT */}
    <div className="md:col-span-2 space-y-4 text-md leading-relaxed text-justify">
      <p>
        โครงการ Line Girl เป็นเว็บไซต์สำหรับการสั่งอาหารจากร้านค้าล่วงหน้า
        เพื่ออำนวยความสะดวกให้กับลูกค้าที่ไม่ต้องการออกไปสั่งอาหารด้วยตนเอง
        ด้วยเหตุผลต่าง ๆ เช่น สภาพอากาศไม่เอื้ออำนวย ข้อจำกัดด้านเวลา
        หรือหลีกเลี่ยงสถานที่ที่มีผู้คนหนาแน่น นอกจากนี้ เว็บไซต์ยังเป็นอีกหนึ่งช่องทางสำหรับ
        ผู้ประกอบการร้านอาหารในการขยายโอกาสทางธุรกิจ โดยสามารถนำเสนอและจำหน่ายอาหารผ่าน
        แพลตฟอร์มได้อย่างสะดวกและเข้าถึงลูกค้าได้มากขึ้น
      </p>

      <p>
        ภายในระบบมีส่วนของ Restaurant สำหรับให้ร้านค้าสามารถจัดการเมนูอาหาร ดูภาพรวมของรายการสินค้า
        รวมถึงเพิ่ม ลบ และแก้ไขข้อมูลเมนูได้อย่างสะดวก เพื่อให้การบริหารจัดการร้านค้าเป็นไปอย่างมี
        ประสิทธิภาพ ทั้งนี้ ระบบอยู่ภายใต้การดูแลของ ผู้ดูแลระบบ (Admin) ซึ่งมีหน้าที่จัดการข้อมูลของ
        ผู้ใช้งานทั้งหมดที่ลงทะเบียนในระบบ รวมถึงสามารถเพิ่ม ลบ และแก้ไขข้อมูลได้ตามความเหมาะสม
        เพื่อให้การดำเนินงานภายในแพลตฟอร์มเป็นไปอย่างราบรื่น และช่วยยกระดับประสบการณ์ของผู้ใช้งาน
        ทั้งในฝั่งลูกค้าและผู้ประกอบการให้ดียิ่งขึ้น
      </p>
    </div>

  </div>
</section>



        </div>
    );
}
