import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

type Article = {
  id: number;
  documentId: string;
  title: string;
  slug?: string | null;
  content: Array<any>;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export default function HomeScreen() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/articles"); //192.168.0.150
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const json = await res.json();
        console.log("Strapi response:", json);
        setArticles(json.data ?? []);
      } catch (err: any) {
        console.error("Fetch failed:", err);
        setError("Kunde inte hämta artiklar från Strapi.");
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Laddar artiklar...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Artiklar</Text>
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const firstParagraph = item.content?.[0]?.children?.[0]?.text ?? "";

          return (
            <View style={styles.articleCard}>
              <Text style={styles.title}>{item.title}</Text>
              {firstParagraph !== "" && (
                <Text style={styles.content}>{firstParagraph}</Text>
              )}
            </View>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  articleCard: { padding: 12, backgroundColor: "#f2f2f2", borderRadius: 8 },
  title: { fontSize: 18, fontWeight: "600" },
  content: { marginTop: 5, color: "#555" },
  separator: { height: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
