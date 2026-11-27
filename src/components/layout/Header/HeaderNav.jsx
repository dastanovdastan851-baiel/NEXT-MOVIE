import { HEADER_NAVIGATE_DATA } from "../../../data/HeaderNavigateData"

const HeaderNav = () => {
    return <nav>
        {HEADER_NAVIGATE_DATA.map((href) =>(
            <a href={href.link} key={href.id}>{href.title}</a>
        ))}
    </nav>
       
    
}

export default HeaderNav