import './syl-button.css';
function Button() {
  return (
    <button className="btn">Click Me</button>
  );
}
function Header() {
  return (
    <div className="header-button">
        {Button()} {Button()}
        <br/>
        {Button()} {Button()}
                <br/>
        {Button()} {Button()}
        <br/>
        {Button()} {Button()}
        <br/>
        {Button()} {Button()}
        <br/>
        {Button()} {Button()}
        <br/>
        {Button()} 

        
    </div>
  );
}
export default Header;