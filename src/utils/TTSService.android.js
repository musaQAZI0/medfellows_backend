import { Platform } from 'react-native';

const createFallbackTTS = () => ({
  setDefaultRate: () => {},
  setDefaultPitch: () => {},
  addEventListener: () => ({ remove: () => {} }),
  speak: async () => {},
  stop: async () => {},
  pause: async () => {},
  resume: async () => {},
});

const resolveTts = () => {
  const fallback = createFallbackTTS();

  try {
    const ttsModule = require('react-native-tts');
    const nativeTts = ttsModule?.default ?? ttsModule;

    if (!nativeTts) {
      return fallback;
    }

    return {
      setDefaultRate:
        typeof nativeTts.setDefaultRate === 'function'
          ? nativeTts.setDefaultRate.bind(nativeTts)
          : fallback.setDefaultRate,
      setDefaultPitch:
        typeof nativeTts.setDefaultPitch === 'function'
          ? nativeTts.setDefaultPitch.bind(nativeTts)
          : fallback.setDefaultPitch,
      addEventListener:
        typeof nativeTts.addEventListener === 'function'
          ? nativeTts.addEventListener.bind(nativeTts)
          : fallback.addEventListener,
      speak:
        typeof nativeTts.speak === 'function'
          ? nativeTts.speak.bind(nativeTts)
          : fallback.speak,
      stop:
        typeof nativeTts.stop === 'function'
          ? nativeTts.stop.bind(nativeTts)
          : fallback.stop,
      pause:
        typeof nativeTts.pause === 'function'
          ? nativeTts.pause.bind(nativeTts)
          : fallback.pause,
      resume:
        typeof nativeTts.resume === 'function'
          ? nativeTts.resume.bind(nativeTts)
          : fallback.resume,
    };
  } catch (error) {
    return fallback;
  }
};

const Tts = resolveTts();

class TTSService {
  constructor() {
    // Single-string mode
    this.isSpeaking = false;
    this.isPaused = false;
    this.currentText = '';
    this.onFinishCallback = null;

    // Multi-chunk (highlighting) mode
    this.isMultiMode = false;
    this.currentChunks = [];
    this.currentChunkIndex = 0;
    this.onChunkChangeCallback = null;
    this.onMultiFinishCallback = null;
    this.isLegitimateFinish = true;
    this.isNewTextPassed = false;

    Tts.setDefaultRate(0.4);
    Tts.setDefaultPitch(1.0);

    // TTS Events
    Tts.addEventListener('tts-start', () => {
      this.isSpeaking = true;
      this.isPaused = false;
      this.isLegitimateFinish = true;
      this.isNewTextPassed = false;
    });

    Tts.addEventListener('tts-finish', () => {
      this.isSpeaking = false;
      this.isPaused = false;
      if (this.isNewTextPassed) {
        this.isNewTextPassed = false;
        return;
      }

      if (this.isLegitimateFinish) {
        if (this.isMultiMode && this.currentChunks.length > 0) {
          if (this.currentChunkIndex < this.currentChunks.length - 1) {
            this.currentChunkIndex++;
            if (this.onChunkChangeCallback) {
              this.onChunkChangeCallback(this.currentChunkIndex);
            }
            Tts.speak(this.currentChunks[this.currentChunkIndex]);
          } else {
            this.isMultiMode = false;
            if (this.onMultiFinishCallback) {
              this.onMultiFinishCallback();
            }
          }
        } else {
          if (this.onFinishCallback) {
            this.onFinishCallback();
          }
        }
      }
    });

    Tts.addEventListener('tts-cancel', () => {
      this.isSpeaking = false;
      this.isLegitimateFinish = false;
      this.isNewTextPassed = true;
    });

    Tts.addEventListener('tts-pause', () => {
      this.isLegitimateFinish = false; 
    });
  }

  // === SINGLE TEXT MODE ===
  async speak(text) {
    try {
      this.isNewTextPassed = true;
      if (this.isSpeaking || this.isPaused) {
        await Tts.stop();
      }
      this.currentText = text;
      this.isPaused = false;
      await Tts.speak(text);
    } catch (error) {
      console.error('TTS Speak Error:', error);
    }
  }

  setOnFinishCallback(callback) {
    this.onFinishCallback = callback;
  }

  clearOnFinishCallback() {
    this.onFinishCallback = null;
  }

  async stop() {
    try {
      this.isNewTextPassed = true;
      await Tts.stop();
      this.isPaused = false;
      this.isSpeaking = false;
      this._resetMultiState();
    } catch (error) {
      console.error('TTS Stop Error:', error);
    }
  }

  async pause() {
    try {
      if (Platform.OS === 'ios') {
        await Tts.pause();
        this.isPaused = true;
        this.isSpeaking = false;
      } else {
        await Tts.stop();
        this.isPaused = true;
        this.isSpeaking = false;
      }
    } catch (error) {
      console.error('TTS Pause Error:', error);
    }
  }

  async resume() {
    try {
      if (this.isPaused) {
        if (Platform.OS === 'ios') {
          await Tts.resume();
        } else {
          await this.speak(this.currentText);
        }
        this.isPaused = false;
        this.isSpeaking = true;
      }
    } catch (error) {
      console.error('TTS Resume Error:', error);
    }
  }

  async restart() {
    try {
      await Tts.stop();
      this.isPaused = false;
      this.isSpeaking = true;
      await this.speak(this.currentText);
    } catch (error) {
      console.error('TTS Restart Error:', error);
    }
  }

  getState() {
    return {
      isSpeaking: this.isSpeaking,
      isPaused: this.isPaused,
      currentText: this.currentText,
    };
  }

  // === MULTI-CHUNK MODE (FOR HIGHLIGHTING) ===

  speakInChunks(
    chunksArray,
    onChunkChange = null,
    onFinish = null,
    startIndex = 0,
  ) {
    this._resetMultiState();

    this.currentChunkIndex = startIndex;
    this.currentChunks = chunksArray;
    this.currentIndex = startIndex; 
    this.onChunkChangeCallback = onChunkChange;
    this.onMultiFinishCallback = onFinish;
    this.isMultiMode = true;
    

    if (this.currentChunks.length > 0) {
      if (this.onChunkChangeCallback)
        this.onChunkChangeCallback(this.currentIndex);
      Tts.speak(this.currentChunks[this.currentIndex]);
    }
  }
  _resetMultiState() {
    this.currentChunks = [];
    this.currentChunkIndex = 0;
    this.onChunkChangeCallback = null;
    this.onMultiFinishCallback = null;
    this.isMultiMode = false;
  }

  clearOnChunkChangeCallback() {
    this.onChunkChangeCallback = null;
  }

  clearOnMultiFinishCallback() {
    this.onMultiFinishCallback = null;
  }
}

const ttsService = new TTSService();
export default ttsService;
