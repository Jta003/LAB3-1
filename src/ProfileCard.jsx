import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Dark/Light Mode toggle
    const toggleTheme = () => setIsDarkMode(prev => !prev);

    // Avatar initials
    const getInitials = (name) =>
        name.split(' ').map(n => n[0]).join('').toUpperCase();

    // Skill click alert
    const handleSkillClick = (skill) => {
        alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
    };

    // Card click → เพิ่ม view count
    const handleCardClick = () => setViewCount(prev => prev + 1);

    // Toggle favorite hobby
    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prev =>
            prev.includes(hobby)
                ? prev.filter(h => h !== hobby)
                : [...prev, hobby]
        );
    };

    // Show/hide contact form
    const handleContactClick = (e) => {
        e.stopPropagation();
        setShowContactForm(prev => !prev);
    };

    const cardClassName = `profile-card ${isDarkMode ? 'dark' : ''}`;

    return (
        <div className={cardClassName} onClick={handleCardClick}>
            {/* Dark Mode Toggle */}
            <button className="toggle-theme" onClick={toggleTheme}>
                {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>

            {/* View Counter */}
            <div className="view-counter">👁️ Views: {viewCount}</div>

            {/* Header */}
            <div className="profile-header">
                <div className="profile-avatar">
                    {profile.avatarUrl ? (
                        <img
                            src={profile.avatarUrl}
                            alt={profile.name}
                            className="avatar-image"
                        />
                    ) : (
                        getInitials(profile.name)
                    )}
                </div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
            </div>

            {/* Info */}
            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)}
                        {profile.gpa >= 3.5 && ' 🌟'}
                    </div>
                </div>
            </div>

            {/* Achievement Badges */}
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
                    {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
                </div>
            </div>

            {/* Hobbies */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, index) => (
                        <li
                            key={index}
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavoriteHobby(hobby);
                            }}
                        >
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Skills */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-tag"
                            onClick={() => handleSkillClick(skill)}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, index) => {
                            let emoji = '🔗';
                            const platform = link.platform.toLowerCase();
                            if (platform.includes('git')) emoji = '🐙';
                            else if (platform.includes('facebook')) emoji = '🔗';
                            else if (platform.includes('instagram')) emoji = '📸';
                            else if (platform.includes('linkedin')) emoji = '💼';
                            return (
                                <a
                                    key={index}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                >
                                    <span>{emoji}</span> {link.platform}
                                </a>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Contact Form */}
            {showContactForm && (
                <div className="contact-form">
                    <h3>Contact {profile.name}</h3>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert('ส่งข้อความแล้ว!');
                            setShowContactForm(false);
                        }}
                    >
                        <input type="text" placeholder="ชื่อ" required />
                        <input type="email" placeholder="อีเมล" required />
                        <textarea placeholder="ข้อความ" required />
                        <button type="submit">ส่ง</button>
                    </form>
                </div>
            )}

            {/* Contact Button */}
            <button className="contact-button" onClick={handleContactClick}>
                📧 ติดต่อ {profile.name}
            </button>
        </div>
    );
}

export default ProfileCard;
