import React, { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import TrackPlayer from "react-native-track-player";

const STREAM_URL =
  "https://indigofmradio.podomatic.com/enclosure/2025-08-02T16_21_25-07_00.mp3";

export default function App() {
  useEffect(() => {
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
      TrackPlayer.reset(); // <-- Use reset instead of destroy
    };
  }, []);

  const handlePlay = async () => {
    await TrackPlayer.play();
  };

  const handlePause = async () => {
    await TrackPlayer.pause();
  };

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
