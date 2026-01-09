import React from "react";
import {
  View,
  Text,
  FlatList,
  Alert,
  Keyboard,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CustomButton from "../components/CustomButton";
import CustomTextInput from "../components/CustomTextInput";

const Stack = createNativeStackNavigator();

// --------------------------------------------------------
// LIST SCREEN
// --------------------------------------------------------
class ListScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = { listData: [] };
  }

  componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      this.loadRestaurants();
    });
  }

  loadRestaurants = async () => {
    const raw = await AsyncStorage.getItem("restaurants");
    const restaurants = raw ? JSON.parse(raw) : [];
    this.setState({ listData: restaurants });
  };

  deleteRestaurant = (key) => {
    Alert.alert("Delete", "Remove restaurant?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = this.state.listData.filter(r => r.key !== key);
          await AsyncStorage.setItem("restaurants", JSON.stringify(updated));
          this.setState({ listData: updated });
        }
      }
    ]);
  };

  renderItem = ({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.itemName}>{item.name}</Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => this.deleteRestaurant(item.key)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Restaurants</Text>

        <FlatList
          style={{ width: "94%" }}
          data={this.state.listData}
          keyExtractor={(item) => item.key.toString()}
          renderItem={this.renderItem}
        />

        <CustomButton
          text="Add Restaurant"
          onPress={() => this.props.navigation.navigate("Add")}
        />
      </View>
    );
  }
}

// --------------------------------------------------------
// ADD SCREEN
// --------------------------------------------------------
class AddScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = { name: "", error: null };
  }

  validate = () => {
    const { name } = this.state;
    if (!name.trim()) return "Restaurant name required";
    if (name.length < 2) return "Name must be at least 2 characters";
    return null;
  };

  save = async () => {
    const error = this.validate();
    if (error) {
      this.setState({ error });
      return;
    }

    const raw = await AsyncStorage.getItem("restaurants");
    const restaurants = raw ? JSON.parse(raw) : [];

    const newRestaurant = {
      key: Date.now(),      // FIX unique ID
      name: this.state.name.trim()
    };

    restaurants.push(newRestaurant);

    await AsyncStorage.setItem("restaurants", JSON.stringify(restaurants));
    Keyboard.dismiss();
    this.props.navigation.goBack();
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Add Restaurant</Text>

        <CustomTextInput
          label="Restaurant Name"
          value={this.state.name}
          onChangeText={(text) => this.setState({ name: text, error: null })}
          error={this.state.error}
        />

        <CustomButton text="Save" onPress={this.save} />
      </View>
    );
  }
}

// --------------------------------------------------------
export default function RestaurantsScreen() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="List" component={ListScreen} />
      <Stack.Screen name="Add" component={AddScreen} />
    </Stack.Navigator>
  );
}

// --------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: { fontSize: 28, marginBottom: 20 },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderColor: "#ccc"
  },
  itemName: { fontSize: 18 },
  deleteButton: {
    backgroundColor: "red",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5
  },
  deleteButtonText: { color: "white", fontSize: 14 }
});
