
document.getElementById("theme").onclick = function () {
  document.body.classList.toggle("dark");
};


document.getElementById("form").onsubmit = function (e) {
  e.preventDefault();                                  

  let name = document.getElementById("name").value;   
  let  phone = document.getElementById("phone").value;
  let  course = document.getElementById("course").value;
  let msg = document.getElementById("msg");            

  if (name === "") {
    msg.innerText = "Please enter your name";
  } else if (phone.length !== 10) {
    msg.innerText = " Phone must be 10 digits";
  } else if (course === "") {
    msg.innerText = " Please select a course";
  } else {
    msg.innerText = "Thank you " + name + "! We will call you.";
  }
};
