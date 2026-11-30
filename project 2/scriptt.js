// Display a dynamic welcome message based on the time of day
window.onload = function() {
    const welcomeMsg = document.getElementById("welcome-msg");
    const hours = new Date().getHours();
    let greeting = "Welcome to the official department portal.";
    
    if (hours < 12) {
        greeting = "Good Morning! Welcome to the CSE Department portal.";
    } else if (hours < 18) {
        greeting = "Good Afternoon! Welcome to the CSE Department portal.";
    } else {
        greeting = "Good Evening! Welcome to the CSE Department portal.";
    }
    
    welcomeMsg.textContent = greeting;
};