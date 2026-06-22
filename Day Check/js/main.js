const store = document.getElementById("day")
const button = document.getElementById("btn")

button.addEventListener("click",(e)=>{
  e.preventDefault()

  switch(Number(store.value)){
      case 1:
        alert("Monday");
        break;     
      case 2:
        alert("Tuesday");
        break;     
      case 3:
        alert("Wednesday");
        break;     
      case 4:
        alert("Thursday");
        break;     
      case 5:
        alert("Fridday");
        break;     
      case 6:
        alert("Sutarday");
        break;     
      case 7:
        alert("Sunday");
        break;     
     
        default:
            alert("Please Enter Valid  Number")

            
  }
    store.value="";
})