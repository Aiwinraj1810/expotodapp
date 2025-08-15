import { View, Text, TextInput, Button } from "react-native";
import { useRouter } from "expo-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";

type TodoFormData = {
  title: string;
  description?: string;
};

export default function Add() {
  const router = useRouter();
  const queryClient = useQueryClient();

  // Initialize react-hook-form
  const { control, handleSubmit, reset } = useForm<TodoFormData>({
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const { mutate: addTodo, isPending: isAddPending } = useMutation<
    void,
    Error,
    TodoFormData
  >({
    mutationFn: async (data) => {
      const response = await fetch("http://192.168.0.106:4000/add-todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, isCompleted: false }),
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      router.back();
      reset();
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const onSubmit = (data: TodoFormData) => {
    if (data.title.trim()) {
      addTodo({
        title: data.title.trim(),
        description: data.description?.trim(),
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#222", padding: 20 }}>
      <Text style={{ color: "white", fontSize: 20, marginBottom: 20 }}>
        Add a new task
      </Text>
      <Controller
        control={control}
        name="title"
        rules={{ required: "Title is required" }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <TextInput
              style={{
                backgroundColor: "#fff",
                padding: 10,
                marginVertical: 10,
                borderColor: error ? "red" : "#ccc",
                borderWidth: 1,
              }}
              placeholder="Title"
              value={value}
              onChangeText={onChange}
            />
            {error && (
              <Text style={{ color: "red", marginBottom: 5 }}>
                {error.message}
              </Text>
            )}
          </>
        )}
      />
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={{
              backgroundColor: "#fff",
              padding: 10,
              marginVertical: 10,
              height: 80,
            }}
            placeholder="Description (optional)"
            multiline
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      <Button
        title={isAddPending ? "Adding..." : "Add Task"}
        onPress={handleSubmit(onSubmit)}
        disabled={isAddPending}
      />
    </View>
  );
}
