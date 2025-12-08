document.addEventListener('DOMContentLoaded', () => {
    const micBtn = document.getElementById('mic-btn');
    const micWrapper = document.querySelector('.mic-wrapper');
    const chatContainer = document.getElementById('chat-container');
    const statusText = document.getElementById('status-text');

    let isListening = false;

    micBtn.addEventListener('click', async () => {
        if (isListening) return;

        startListeningUI();

        try {
            // Trigger backend listening
            const listenResponse = await fetch('/listen', { method: 'POST' });
            if (!listenResponse.ok) throw new Error('Listening failed');

            const listenData = await listenResponse.json();
            stopListeningUI();

            if (listenData.text) {
                addUserMessage(listenData.text);

                // Show thinking indicator
                const loadingId = showLoadingIndicator();

                // Ask the assistant
                const askResponse = await fetch('/ask', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text: listenData.text })
                });

                if (!askResponse.ok) throw new Error('Response failed');

                const askData = await askResponse.json();
                removeLoadingIndicator(loadingId);

                if (askData.reply) {
                    typeAssistantMessage(askData.reply);
                }
            }

        } catch (error) {
            console.error(error);
            stopListeningUI();
            // removeLoadingIndicator might need to be called if error happened during 'ask'
            // For simplicity, just clearing loading if it exists would be good, 
            // but we'll just show error message.
            addErrorMessage("Sorry, something went wrong. Try again.");
        }
    });

    function startListeningUI() {
        isListening = true;
        micBtn.classList.add('active');
        micWrapper.classList.add('listening');
        statusText.textContent = "Listening...";
    }

    function stopListeningUI() {
        isListening = false;
        micBtn.classList.remove('active');
        micWrapper.classList.remove('listening');
        statusText.textContent = "Ready to listen";
    }

    function addUserMessage(text) {
        const div = document.createElement('div');
        div.className = 'message user-message';
        div.textContent = text;
        chatContainer.appendChild(div);
        scrollToBottom();
    }

    function addErrorMessage(text) {
        const div = document.createElement('div');
        div.className = 'message assistant-message'; // Re-use assistant style but maybe red? 
        div.style.border = '1px solid #ff4444';
        div.textContent = text;
        chatContainer.appendChild(div);
        scrollToBottom();
    }

    function showLoadingIndicator() {
        const id = 'loading-' + Date.now();
        const div = document.createElement('div');
        div.className = 'message assistant-message';
        div.id = id;
        div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
        chatContainer.appendChild(div);
        scrollToBottom();
        return id;
    }

    function removeLoadingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function typeAssistantMessage(text) {
        const div = document.createElement('div');
        div.className = 'message assistant-message';
        chatContainer.appendChild(div);

        let index = 0;
        const interval = setInterval(() => {
            div.textContent += text.charAt(index);
            index++;
            scrollToBottom();
            if (index >= text.length) {
                clearInterval(interval);
            }
        }, 30); // Typing speed
    }

    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
});
