const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// عرض رسالة
function addMessage(msg, sender) {
  const div = document.createElement('div');
  div.textContent = msg;
  div.className = sender === 'user' ? 'text-right mb-2' : 'text-left mb-2';
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// إرسال رسالة للـ AI
async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  addMessage(msg, 'user');
  userInput.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    addMessage(data.reply, 'bot');
  } catch {
    addMessage('حصل خطأ في الاتصال بالـ AI 😢', 'bot');
  }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', e => { if(e.key==='Enter') sendMessage(); });

// إعلان تلقائي كل 5 دقايق
setInterval(() => {
  addMessage('📢 الإعلانات هي الوسيلة الوحيدة لدعم YoussefAI ❤️', 'bot');
}, 300000);
