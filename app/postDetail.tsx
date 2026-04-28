import { getPostDetail, getUserDetail, getPostComments } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View, ScrollView, StyleSheet } from "react-native";

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getCommentsData();
    }
    if (userId) {
      getUserData();
    }
  }, [id, userId]);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) {
        setUser(res.data);
      } else {
        console.log("error fetching user");
      }
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) {
        setPost(res.data);
      } else {
        console.log("error fetching post detail");
      }
    });
  };

  const getCommentsData = () => {
    getPostComments(Number(id)).then((res) => {
      if (res.status === 200) {
        setComments(res.data);
      } else {
        console.log("error fetching comments");
      }
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.postSection}>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>
        
        <View style={styles.authorSection}>
          <Text style={styles.authorHeader}>Post Created By</Text>
          <Text style={styles.authorText}>Name: {user?.name}</Text>
          <Text style={styles.authorText}>Email: {user?.email}</Text>
        </View>
      </View>

      <View style={styles.commentsSection}>
        <Text style={styles.commentsHeader}>Comments ({comments.length})</Text>
        {comments.map((comment) => (
          <View key={comment.id} style={styles.commentCard}>
            <Text style={styles.commentName}>{comment.name}</Text>
            <Text style={styles.commentEmail}>{comment.email}</Text>
            <Text style={styles.commentBody}>{comment.body}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  contentContainer: {
    padding: 16,
  },
  postSection: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    textAlign: "center",
  },
  body: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 20,
  },
  authorSection: {
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#eeeeee",
  },
  authorHeader: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
    color: "#555",
  },
  authorText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  commentsSection: {
    marginTop: 10,
  },
  commentsHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
  },
  commentCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  commentName: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#222",
    marginBottom: 2,
  },
  commentEmail: {
    fontSize: 12,
    color: "#007AFF",
    marginBottom: 8,
  },
  commentBody: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
});
