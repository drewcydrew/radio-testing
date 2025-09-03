import React, { useEffect, useState } from "react";
import { Platform, Button, StyleSheet, Text, View } from "react-native";
import TrackPlayer from "react-native-track-player";

// @ts-ignore
import ReactAudioPlayer from "react-audio-player";

const MP3_URL =
  "https://indigofmradio.podomatic.com/enclosure/2025-08-02T16_21_25-07_00.mp3";
const RADIO_URL = "https://internetradio.indigofm.au:8032/stream";

export default function App() {
  const [source, setSource] = useState<"mp3" | "radio">("mp3");
  const STREAM_URL = source === "mp3" ? MP3_URL : RADIO_URL;

  useEffect(() => {
    if (Platform.OS !== "web") {
      async function setupPlayer() {
        await TrackPlayer.setupPlayer();
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: "track1",
          url: STREAM_URL,
          title: source === "mp3" ? "Online MP3" : "Live Radio",
          artist: "Indigo FM",
        });
      }
      setupPlayer();
      return () => {
        TrackPlayer.reset();
      };
    }
  }, [STREAM_URL, source]);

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

  const handleSourceChange = (newSource: "mp3" | "radio") => {
    setSource(newSource);
  };

  // Web implementation
  if (Platform.OS === "web") {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h2>Indigo FM Player (Web)</h2>
        <div style={{ marginBottom: 20 }}>
          <button
            onClick={() => handleSourceChange("mp3")}
            disabled={source === "mp3"}
          >
            Play MP3
          </button>
          <button
            onClick={() => handleSourceChange("radio")}
            disabled={source === "radio"}
          >
            Play Live Radio
          </button>
        </div>
        <ReactAudioPlayer src={STREAM_URL} controls autoPlay />
      </div>
    );
  }

  // Mobile implementation
  return (
    <View style={styles.container}>
      <Text>Indigo FM Player</Text>
      <View style={{ flexDirection: "row", marginBottom: 20 }}>
        <Button
          title="Play MP3"
          onPress={() => handleSourceChange("mp3")}
          disabled={source === "mp3"}
        />
        <View style={{ width: 10 }} />
        <Button
          title="Play Live Radio"
          onPress={() => handleSourceChange("radio")}
          disabled={source === "radio"}
        />
      </View>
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
