
const aiButton = document.getElementById("aiButton");
const aiChat = document.getElementById("aiChat");
const closeChat = document.getElementById("closeChat");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

aiButton.addEventListener("click", () => {
  aiChat.classList.toggle("active");
});

closeChat.addEventListener("click", () => {
  aiChat.classList.remove("active");
});

function addMessage(message, type) {
  const div = document.createElement("div");
  div.className = type + "-message";
  div.textContent = message;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getResponse(question) {
  const q = question.toLowerCase();

  if (q.includes("skill") || q.includes("technology")) {
    return "Aditya has knowledge of C, C++, Java, Kotlin, React, Android development, HTML, CSS, SQL and data analytics tools.";
  }

  if (q.includes("blinkit") || q.includes("experience") || q.includes("work")) {
    return "Aditya currently works as an Assistant Store Manager at Blinkit, part of Eternal. His experience includes team leadership, quick-commerce operations and store performance management.";
  }

  if (q.includes("education") || q.includes("college") || q.includes("degree")) {
    return "Aditya completed his B.Tech in Computer Science and Engineering from Lovely Professional University.";
  }

  if (q.includes("project")) {
    return "Aditya has worked on a Quick Commerce Operations Dashboard and a grocery app concept. He is also exploring AI-powered operations solutions.";
  }

  if (q.includes("ai")) {
    return "Aditya is interested in artificial intelligence, automation and applying AI to real-world business operations.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("linkedin")) {
    return "You can connect with Aditya through the LinkedIn, GitHub and email links in the Contact section.";
  }

  if (q.includes("about") || q.includes("who")) {
    return "Aditya Kumar is a Computer Science Engineer and operations professional who combines technical knowledge with hands-on business experience.";
  }

  return "That's a great question! Explore Aditya's About, Skills, Experience and Projects sections to learn more. You can also contact him directly.";
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const question = chatInput.value.trim();
  if (!question) return;

  addMessage(question, "user");
  chatInput.value = "";

  setTimeout(() => {
    addMessage(getResponse(question), "bot");
  }, 500);
});
