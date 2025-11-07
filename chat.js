const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const imgSend = document.getElementById("imgSend");
const imgInput = document.getElementById("imgInput");

// 📨 Function to display message
function addMessage(content, type = "sent", isImage = false) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);

  if (isImage) {
    const img = document.createElement("img");
    img.src = content;
    img.classList.add("chat-img");
    msg.appendChild(img);
  } else {
    msg.textContent = content;
  }

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight; // auto scroll
}

// 🧠 Function to show auto reply
function autoReply() {
  setTimeout(() => {
    const replies = [
      "Got it!",
      "Okay 👍",
      "Nice message!",
      "Haha 😂",
      "Great point!",
      "I'll check it!"
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, "received");
  }, 800);
}

// 📨 Text Message Send Handler
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = messageInput.value.trim();
  if (message === "") return;
  addMessage(message, "sent");
  messageInput.value = "";
  autoReply();
});

// 🖼️ Image Send Handler
imgSend.addEventListener("click", () => {
  imgInput.click();
});

imgInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      addMessage(event.target.result, "sent", true);
      autoReply();
    };
    reader.readAsDataURL(file);
  }
});
