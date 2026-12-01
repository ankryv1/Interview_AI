import {useRef, useState } from "react";

export const useSpeechRecognition =()=>{
    const recognitionRef = useRef(null);

    const [transcript, setTranscript] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState("");

    const startListening =  ()=>{

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setError("Speech recognition is not supported in this browser.");
            return;
        }
        setError("");
        setTranscript("");

        const recognition = new SpeechRecognition();
        recognition.lang = "en-IN";
        recognition.continuous = true;
        recognition.interimResults = true; 
  
        recognition.onresult = (event) =>{

            let finalTranscript = "";
            let interimTranscript = "";

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const text = event.results[i][0].transcript;
                
                if (event.results[i].isFinal) {
                    finalTranscript += text+ " ";
                } else {
                    interimTranscript += text;                    
                }
                }
                setTranscript(prev => {
                    return prev+finalTranscript;
                });
        }

        recognition.onerror = (event) =>{
            setError(event.error);
            setIsListening(false);
        }

        recognition.onend = () =>{
            setIsListening(false);
        }
        recognitionRef.current = recognition;

        recognition.start();
        setIsListening(true);
    
    }

    const stopListening =()=>{
        recognitionRef.current?.stop();
        setIsListening(false);
    }

    const resetTranscript =() =>{
        setTranscript("");
        setError("");
    }
    return {transcript, isListening, error, startListening, stopListening, resetTranscript}

}
