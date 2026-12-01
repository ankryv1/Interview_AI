
export const speakQuestionFunction = (question) =>{
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang = 'en-IN';

    utterance.rate = 1.4; // Set the speech rate (0.1 to 10)
    utterance.pitch = 1.0;
    utterance.volume = 1.0; // Set the volume (0 to 1)

    utterance.onstart =()=>{
        console.log("AI speech started");
    }
    utterance.onend=()=>{
        console.log("AI speech ended");
    }

    utterance.onerror = (error) =>{
        console.log("speech error:", error);
    }


    window.speechSynthesis.speak(utterance);
}