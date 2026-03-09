import { Platform } from 'react-native';

const createNoopTTSService = () => ({
  speak: async () => {},
  stop: async () => {},
  pause: async () => {},
  resume: async () => {},
  restart: async () => {},
  speakInChunks: () => {},
  setOnFinishCallback: () => {},
  clearOnFinishCallback: () => {},
  clearOnChunkChangeCallback: () => {},
  clearOnMultiFinishCallback: () => {},
  getState: () => ({
    isSpeaking: false,
    isPaused: false,
    currentText: '',
  }),
});

const isValidService = service =>
  service &&
  typeof service.speak === 'function' &&
  typeof service.stop === 'function' &&
  typeof service.pause === 'function' &&
  typeof service.resume === 'function' &&
  typeof service.setOnFinishCallback === 'function' &&
  typeof service.clearOnFinishCallback === 'function';

const resolveService = () => {
  try {
    const moduleRef =
      Platform.OS === 'ios'
        ? require('./TTSService.ios')
        : require('./TTSService.android');
    const service = moduleRef?.default ?? moduleRef;
    if (isValidService(service)) {
      return service;
    }
  } catch (error) {
    // Keep app running in Expo Go when native TTS module is unavailable.
  }
  return createNoopTTSService();
};

const ttsService = resolveService();

export default ttsService;
