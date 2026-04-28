import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View, StyleSheet } from "react-native";
import { getPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);

  // useFocusEffect is used so that when we navigate back from the add post screen,
  // it refreshes the data.
  useFocusEffect(
    useCallback(() => {
      getAllPosts();
    }, [])
  );

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
      } else {
        console.log("error");
      }
    });
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/newPost")}
      >
        <Text style={styles.addButtonText}>+ Add New Post</Text>
      </Pressable>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={styles.postCard}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <Text style={styles.postTitle}>Title: {post.title}</Text>
            <Text numberOfLines={2} style={styles.postBody}>{post.body}</Text>
            <Text style={styles.postFooter}>Post ID: {post.id}  •  User ID: {post.userId}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 8,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  postCard: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginBottom: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6,
  },
  postBody: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  postFooter: {
    fontSize: 12,
    color: "#999",
    fontWeight: "500",
  },
});
