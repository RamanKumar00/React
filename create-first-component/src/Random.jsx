function Random(){
  let number = Math.random()* 100;
  
  return <h3 style={{'backgroundColor': '#854121'}}>Random number is: {number}</h3>
}

export default Random;