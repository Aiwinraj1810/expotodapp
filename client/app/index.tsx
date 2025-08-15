import { View, Text, Button, FlatList, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getTodos, toggleTodo } from "../api/api.js"; // Define toggleTodoApi to call your PATCH API

export default function Home() {
  const queryClient = useQueryClient();

  const { data: todos, isLoading, isError } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const toggleMutation = useMutation( {
     mutationFn: (id: string) => toggleTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey :["todos"]});
    },
  });

  const handleToggle = (id : string) => {
    toggleMutation.mutate(id);
  };

  if (isLoading) return <Text style={{ color: "white" }}>Loading todos...</Text>;
  if (isError) return <Text style={{ color: "red" }}>Error loading todos</Text>;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#222",
      }}
    >
      <Text style={{ color: "white", fontSize: 24 }}>Welcome to todo</Text>
      <Link href="/add" asChild>
        <Button title="Add Todo" />
      </Link>
      <FlatList
        data={todos}
        keyExtractor={(item) => item._id}
        style={{ marginTop: 30, width: "80%" }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleToggle(item._id)}>
            <View
              style={{
                backgroundColor: "#333",
                padding: 10,
                marginVertical: 5,
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  color: item.isCompleted ? "green" : "white",
                  textDecorationLine: item.isCompleted ? "line-through" : "none",
                }}
              >
                {item.title}
              </Text>
              {item.description ? (
                <Text style={{ color: "gray", fontSize: 14 }}>
                  {item.description}
                </Text>
              ) : null}
              <Text style={{ color: "gray", fontSize: 12 }}>
                Created at: {new Date(item.createdAt).toLocaleString()}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ color: "gray", marginTop: 10 }}>No todos yet.</Text>
        }
      />
    </View>
  );
}
