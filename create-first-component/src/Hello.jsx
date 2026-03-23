function Hello(){
  let myName = "Raman"
  let fullname = () => {
    return "Raman Kumar"
  }
  return <h3>
    Hello this is the future speaking.I am your friend {fullname()}
  </h3>
}
export default Hello;