import { useCallback, useEffect, useState } from 'react'

// Read aloud is only offered when the browser actually has a voice for the language.
// Uzbek voices are rare, so the button correctly disappears in that case.
export function useSpeech(text, lang) {
  const [voices, setVoices] = useState([])
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined
    const update = () => setVoices(window.speechSynthesis.getVoices())
    update()
    window.speechSynthesis.addEventListener('voiceschanged', update)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', update)
  }, [])

  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    voices.some((voice) => voice.lang.toLowerCase().startsWith(lang.toLowerCase()))

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  const speak = useCallback(() => {
    if (!supported || !text) return
    stop()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.9
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }, [supported, text, lang, stop])

  useEffect(() => {
    if (!speaking) return undefined
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [speaking, text, lang])

  useEffect(() => () => stop(), [stop])

  return { supported, speaking, speak, stop }
}
