/* script.js */

// Your updated letter text (JJ + Daisy)
const myLetter = `We have been together for 3 wonderful full years. From our walks along Flagpole while I was having my moot crisis to our walks around T4. To slow dancing on 11th Night, being very patient with me every step of the way.\n\nHandling my breakdowns whether it be studies or life events. For sticking by me even when I was annoying as hell with my repetitive antics. You loved me while I was eating ice cream and you still love me for who I am….\n\nI am very fortunate for being with a person like you. I still cant believe we have crossed 3 years… a feat that if you told me 4 years ago that I would have a wonderful headstrong woman who loves me so much and ensures I feel loved every step of the way, I would not have believed it (would have even asked if someone was paid to love me at that point to be very honest..haha).\n\nI love you to the moon and back and hope to having many more years with you, my Daisy.\n\nLove,\nJJ`;

// Wait for the HTML elements to load
document.addEventListener('DOMContentLoaded', () => {
    
    const envelope = document.getElementById('envelope-main');
    const typewriterElement = document.getElementById("typewriter");
    const cursorElement = document.getElementById("cursor-element");

    let i = 0;
    const typingSpeed = 45; // Speed (ms per character)

    // Function for the typewriter effect
    function startTyping() {
        if (i < myLetter.length) {
            typewriterElement.innerHTML += myLetter.charAt(i);
            i++;
            setTimeout(startTyping, typingSpeed);
        } else {
            // Letter is finished, hide the blinking cursor
            cursorElement.style.display = 'none';
        }
    }

    // Logic for when the envelope is clicked
    envelope.addEventListener('click', () => {
        // 1. Add the "open" class. The CSS will handle the flap rotation and envelope fading.
        envelope.classList.add('open');
        
        // 2. Wait 1 second (allows the opening animation to finish) before typing.
        setTimeout(() => {
            // 3. Make the cursor visible
            cursorElement.style.display = 'inline-block';
            // 4. Start the letter reveal
            startTyping();
        }, 1200);
    });

    // Ensure the cursor is hidden before the envelope is opened
    cursorElement.style.display = 'none';
});