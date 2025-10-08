import React from 'react';
import ProfileCard from './ProfileCard';


function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "ศุภโชค แสงจันทร์",
        studentId: "67543210066-6",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 20,
        gpa: 3.5,
        email: "supachok_sa67@live.rmutl.ac.th",
        hobbies: [
            "เขียนโค้ด",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "อ่านหนังสือ"
        ],
        skills: [
            "JavaScript",
            "React.js",
            "HTML/CSS",
            "Python",
            "Git",
            "Node.js"
        ],
        // TODO: นักศึกษาจะเพิ่ม fields เพิ่มเติมใน Challenge
        socialLinks: [
        { platform: "GitHub", url: "https://github.com/Jta003" },
        { platform: "Facebook", url: "https://www.facebook.com/suph.chokh.s.ngcanthr" },
        // เพิ่มเติมตามต้องการ
    ],
    avatarUrl: "././icons/facebook.jpg" 
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;