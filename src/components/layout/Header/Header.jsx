import './Header.css'
import Headericons from './Header.icons'
import HeaderLogo from './HeaderLogo'
import HeaderNav from './HeaderNav'

function Header (){
    return(
        <header id="header">
            <div className="container">
                <div className="header">
                    <HeaderLogo/>
                    <HeaderNav/>
                    <Headericons/>
                </div>
            </div>
        </header>
    )
}

export default Header