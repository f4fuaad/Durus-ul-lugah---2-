/**
 * Utility to speak Arabic phrases using the browser's native SpeechSynthesis API.
 */
export function speakArabic(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve(false);
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Clean text from vocalization symbols if they cause speech synthesis issues,
    // though modern voices read harakat beautifully. Let's send the text directly.
    const cleanText = text;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85; // Slightly slower for clear educational listening

    // Try to find a high-quality Arabic voice
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(
      (voice) => voice.lang.startsWith('ar-SA') || voice.lang.includes('ar')
    );

    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Get available Arabic voices list for debugging or selection.
 */
export function getArabicVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return [];
  }
  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.startsWith('ar-SA') || voice.lang.includes('ar'));
}
