let pop_up = "Welcome to The Bike city";
alert(pop_up);


let footerdate = document.getElementById("footer-date");
let date = new Date().getFullYear();
footerdate.innerHTML= date;

function checkAvailability(stockId) {
    let ST = document.getElementById(stockId).textContent;
    if (ST.includes("In Stock")) {
        alert("Yes! The product is in stock.");
    } else {
        alert("Sorry, this product is currently out of stock.");
    }
}

  function sendMessage() {
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = userInput.value.trim();
    if (message === "") return;

    const userMsg = document.createElement("div");
    userMsg.classList.add("user-message");
    userMsg.textContent = message;
    chatBox.appendChild(userMsg);

    
    const botMsg = document.createElement("div");
    botMsg.classList.add("bot-message");

    if (message.toLowerCase().includes("hi")) {
      botMsg.textContent = "Hi there! Welcome to Bike City.";
    } else if (message.toLowerCase().includes("bike")) {
      botMsg.textContent = "We have a variety of bikes available. Check the Products section!";
    } else {
      botMsg.textContent = "Hi there! Welcome to Bike City.";
    }
    chatBox.scrollTop = chatBox.scrollHeight;
    userInput.value = "";
  }

  function validateForm() {
    const email = document.getElementById("email").value.trim();
    const name = document.getElementById("name").value.trim();
    
     if (!email.includes("@")) {
      alert("Enter the  right email")    
    }
    if(name=="")
{  alert("Enter the  name")
    errorElement.textContent = "";
}
    alert("Form submitted successfully!");
return true;


    
    alert("Form submitted successfully!");
    return true;
}


