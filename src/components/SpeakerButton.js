import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { TouchableOpacity, Image, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import ttsService from '../utils/TTSServiceCompat';
import { getHeightWidth } from '../utils/utility';
import { colors } from '../utils/theme';
import imagePath from '../utils/imagePath';

const SpeakerButton = forwardRef(({ text, containerStyle, iconStyle, mode = 'default', onChunkSpeak, onFinishCallback }, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isFocused = useIsFocused();
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!isFocused || !text || isFocused) {
      ttsService.stop();
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, [isFocused, text]);

  const firstRender = React.useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    onFinishCallback && onFinishCallback();
  }, [isFinished]);

  useEffect(() => {
    const handleTTSFinish = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setIsFinished(prev => !prev);
    };
    ttsService.setOnFinishCallback(handleTTSFinish);
    return () => {
      ttsService.clearOnFinishCallback();
    };
  }, []);

  useEffect(() => {
    return () => {
      ttsService.stop();
    };
  }, []);

  const handlePlay = async () => {
    if (isPlaying) return;

    if (isPaused) {
      await ttsService.resume();
      setIsPaused(false);
    } else {
      if (mode === 'chunked' && typeof onChunkSpeak === 'function') {
        onChunkSpeak(); // 👈 trigger chunked speech externally
      } else {
        await ttsService.stop();
        await ttsService.speak(text); // original single string behavior
      }
    }

    setIsPlaying(true);
  };

  const handlePause = async () => {
    await ttsService.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleRestart = async () => {
    await ttsService.stop();
    await new Promise(res => setTimeout(res, 200));

    if (mode === 'chunked' && typeof onChunkSpeak === 'function') {
      onChunkSpeak();
    } else {
      await ttsService.speak(text);
    }

    setIsPaused(false);
    setIsPlaying(true);
  };


  useImperativeHandle(ref, () => ({
    play: handlePlay,
    pause: handlePause,
    restart: handleRestart,
  }));

  let icon = imagePath.speaker;
  if (isPaused) icon = imagePath.play;
  else if (isPlaying) icon = imagePath.pause;

  return (
    <View style={[styles.speakerIcon, containerStyle]}>
      <TouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={isPlaying ? handlePause : handlePlay}
      >
        <Image
          source={icon}
          style={[styles.speakerImage, iconStyle]}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {(isPlaying || isPaused) && (
        <TouchableOpacity onPress={handleRestart} style={styles.restartButton}>
          <Image
            source={imagePath.restart}
            style={styles.speakerImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  speakerIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: getHeightWidth(false, 0),
    top: getHeightWidth(true, -10),
    width: getHeightWidth(false, 60),
    height: getHeightWidth(false, 30),
    backgroundColor: 'white',
    borderRadius: getHeightWidth(false, 100),
    paddingHorizontal: getHeightWidth(false, 2),
    zIndex: 1000,
    flexDirection: 'row',
    shadowColor: colors.color_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  speakerImage: {
    width: getHeightWidth(false, 20),
    height: getHeightWidth(false, 20),
    marginHorizontal: 5,
  },
  restartButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SpeakerButton;

