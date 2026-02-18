import CTA from "./CTA";
import Logo from "./Logo";
import MenuNav from "./MenuNav";
import './Header.css'



export default function Header() {
  return (
     <header className="header">
      <Logo />
      <MenuNav />
      <CTA />
    </header>
   
  )
}
