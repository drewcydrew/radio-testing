import React, { useEffect } from "react";
import { Platform, Button, StyleSheet, Text, View } from "react-native";
import TrackPlayer from "react-native-track-player";

// @ts-ignore
import ReactAudioPlayer from "react-audio-player";

const STREAM_URL =
  "https://indigofmradio.podomatic.com/enclosure/2025-08-02T16_21_25-07_00.mp3";

export default function App() {
  // Mobile implementation
  useEffect(() => {
    if (Platform.OS !== "web") {
      async function setupPlayer() {
        await TrackPlayer.setupPlayer();
        await TrackPlayer.add({
          id: "track1",
          url: STREAM_URL,
          title: "Online MP3",
          artist: "Unknown",
        });
      }
      setupPlayer();
      return () => {
        TrackPlayer.reset();
      };
    }
  }, []);

  const handlePlay = async () => {
    if (Platform.OS !== "web") {
      await TrackPlayer.play();
    }
  };

  const handlePause = async () => {
    if (Platform.OS !== "web") {
      await TrackPlayer.pause();
    }
  };

  // Web implementation
  if (Platform.OS === "web") {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h2>Minimal Online MP3 Player (Web)</h2>
        <ReactAudioPlayer src={STREAM_URL} controls />
      </div>
    );
  }

  // Mobile implementation
  return (
    <View style={styles.container}>
      <Text>Minimal Online MP3 Player</Text>
      <Button title="Play" onPress={handlePlay} />
      <Button title="Pause" onPress={handlePause} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
