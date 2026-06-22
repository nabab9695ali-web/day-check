const Name = document.getElementById("name")
const Age = document.getElementById("age")
const Nameuser = document.getElementById("username")
const Ageuser = document.getElementById("userage")
const countr = document.getElementById("Cselected")
const staty = document.getElementById("Sselect")
const Indian = document.getElementById("countary")
const Uttarpradesh = document.getElementById("State")

const button = document.getElementById("btn")

button.addEventListener("click", (e) => {
    e.preventDefault();

    var Vaild = true;

    if (Name.value.trim().length <= 2) {
        Nameuser.innerHTML = "Please Inter Correct Name";
        Nameuser.style.color = "red";
         Vaild = false
       
    }

    else {
        Nameuser.innerHTML = "Successfull Name";
        Nameuser.style.color = "green";
       
    }

    if (isNaN(Age.value) || Age.value == "") {
        Ageuser.innerHTML = "Please Enter Vaild Age";
        Ageuser.style.color = "red";
         Vaild = false;
       
    }

    else if (Age.value < 18 || Age.value > 200) {
        Ageuser.innerHTML = "Sorry, you are not eligible to vote. You must be at least 18 years old to vote."

        Ageuser.style.color = "red";
         Vaild = false;
         
    }

    else {
        Ageuser.innerHTML = "✅ Congratulations! You are eligible to vote."
        Ageuser.style.color = "green";
          
    }

    if (countr.value === "India") {
        Indian.innerHTML = "✅ Congratulations! You are eligible to vote.";
        Indian.style.color = "green";
        
     
    }
    else {
        Indian.innerHTML = "You are not eligible to vote because you are not an Indian citizen.";
        Indian.style.color = "red";
         Vaild = false;
          
    }
    if (staty.value === "Uttar Pradesh") {
        Uttarpradesh.innerHTML = "✅ Congratulations! You are eligible to vote.";
        Uttarpradesh.style.color = "green";
      
       
    }

    else {
        Uttarpradesh.innerHTML = "You are not eligible to vote because you are not an belong in Uttar Pradesh.";
        Uttarpradesh.style.color = "red";
           Vaild = false

        
    }

    if (Name.value == "" || Age.value == "" || countr.value == "" || staty.value == "") {
        alert("Please Fill the All input value").staty = "red";
      

    }
   
  if(Vaild){
      alert("✅ Successful! You are eligible to vote.");
      alert.style.color= "green";
  }

    Name.value = "";
    Age.value = "";
    countr.value = "";
    staty.value = "";

    // Nameuser.innerHTML="";
    // Ageuser.innerHTML="";
    //   Indian.innerHTML="";
    //    Uttarpradesh.innerHTML=""




    //   

   

});