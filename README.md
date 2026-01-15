# AssemblyAI Real-Time Transcription VAD Demo

A simple demo to test AssemblyAI's real-time transcription with voice activity detection (VAD) and turn detection capabilities.

## Setup

1. Create a `.env` file in the project root:
   ```
   ASSEMBLYAI_API_KEY=your_api_key_here
   ```

2. Replace `your_api_key_here` with your AssemblyAI API key from https://www.assemblyai.com/dashboard

## Usage

```bash
npm install
node server.js
```

Open http://localhost:3000 in your browser.

## Original Prompt

> Make a simple demo for me that uses Assembly AI to do transcription of audio in real time in the browser for the microphone input. And I want to see all of the messages that are being returned by the Assembly AI API printed out to the console. And in the browser window, I want you to show the transcribed text and also show me some status messages like when the user starts talking and stops talking.
>
> I'm trying to get some really good turn detection and voice activity detection integrated so that I can build a system with conversational components that does not interrupt the user. So I want to see if Assembly AI can do a good job of detecting when I'm talking and when I'm not talking.
>
> So show some kind of indicator in the front end for this. Use whatever framework you think is best. I would guess you want to use Node to build some kind of backend. Use Tailwind for any CSS styling.
>
> Try to keep things as simple as possible. Don't overbuild this system. This is just a demo to test some features. I'm not going to be building this into a bigger project.
