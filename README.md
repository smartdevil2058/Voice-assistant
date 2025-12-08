# Voice-assistant

🏴‍☠️ Luffy - AI Voice AssistantLuffy is a Flask-based voice assistant powered by Google Gemini. It features a web interface and automatically switches between three personalities: General Assistant, Coding Tutor, and Data Science Mentor.⚡ Quick Start1. Install DependenciesBashpip install flask python-dotenv google-genai speechrecognition pyttsx3 pyjokes pyautogui wikipedia pyaudio
2. ConfigurationCreate a .env file in the project root and add your Google Gemini API key:Code snippetAPI_KEY=your_api_key_here
3. Run the AppBashpython voice_Assistant.py
Open your browser to http://127.0.0.1:5000 to use the interface.🎙️ Key CommandsCommandAction"Search [topic]"Reads a Wikipedia summary."Open [site]"Opens YouTube, Google, LinkedIn, etc."SS"Takes and saves a screenshot."Calculator" / "Notepad"Opens system tools."Explain loop..."Triggers Coding Tutor mode."Analyze data..."Triggers Data Science mode."Stop"Shuts down the assistant.
