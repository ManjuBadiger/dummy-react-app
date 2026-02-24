import youtubeLogo from '../assets/youtube.png';
function Header() {
    return (
        <header>
            <img src={youtubeLogo} className="youtube-logo" alt="youtube" />
        </header>
    )
}

export default Header;