import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomButton from "../components/CustomButton";

export default class DecisionScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      restaurants: [],
      people: [],
      vetoed: [],
      chosenPeople: [],
      picked: null
    };
  }

  componentDidMount() {
    this.props.navigation.addListener("focus", () => {
      this.loadData();
    });
  }

  loadData = async () => {
    const rawRestaurants = await AsyncStorage.getItem("restaurants");
    const restaurants = rawRestaurants ? JSON.parse(rawRestaurants) : [];

    const rawPeople = await AsyncStorage.getItem("people");
    const people = rawPeople ? JSON.parse(rawPeople) : [];

    const rawVeto = await AsyncStorage.getItem("vetoed");
    const vetoed = rawVeto ? JSON.parse(rawVeto) : [];

    this.setState({
      restaurants,
      people,
      vetoed,
      chosenPeople: [],
      picked: null
    });
  };

  togglePerson = (item) => {
    const { chosenPeople } = this.state;
    let updated;

    if (chosenPeople.includes(item.key)) {
      updated = chosenPeople.filter(p => p !== item.key);
    } else {
      updated = [...chosenPeople, item.key];
    }

    this.setState({ chosenPeople: updated });
  };

  toggleVeto = async (item) => {
    const { vetoed } = this.state;

    let updated;
    if (vetoed.includes(item.key)) {
      updated = vetoed.filter(v => v !== item.key);
    } else {
      updated = [...vetoed, item.key];
    }

    await AsyncStorage.setItem("vetoed", JSON.stringify(updated));
    this.setState({ vetoed: updated });
  };

  pickRandom = () => {
    const { restaurants, vetoed, chosenPeople } = this.state;

    if (chosenPeople.length === 0) {
      this.setState({ picked: "Nobody is going!" });
      return;
    }

    const allowed = restaurants.filter(
      r => !vetoed.includes(r.key)
    );

    if (allowed.length === 0) {
      this.setState({ picked: "Everyone vetoed everything!" });
      return;
    }

    const index = Math.floor(Math.random() * allowed.length);
    this.setState({ picked: allowed[index].name });
  };

  render() {
    const { restaurants, people, vetoed, chosenPeople, picked } = this.state;

    return (
      <View style={styles.container}>
        <Text style={styles.header}>Decision Time</Text>

        <ScrollView style={{ width: "94%" }}>

          <Text style={styles.section}>Who’s Going?</Text>
          {people.length === 0 && (
            <Text style={styles.empty}>Add people in People tab</Text>
          )}

          {people.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.listItem,
                chosenPeople.includes(item.key) ? styles.selected : {}
              ]}
              onPress={() => this.togglePerson(item)}
            >
              <Text style={styles.itemName}>
                {item.name}
                {chosenPeople.includes(item.key) ? " (GOING)" : ""}
              </Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.section}>Restaurants</Text>
          {restaurants.length === 0 && (
            <Text style={styles.empty}>Add restaurants in Restaurants tab</Text>
          )}

          {restaurants.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.listItem,
                vetoed.includes(item.key) ? styles.vetoed : {}
              ]}
              onPress={() => this.toggleVeto(item)}
            >
              <Text style={styles.itemName}>
                {item.name}
                {vetoed.includes(item.key) ? " (VETOED)" : ""}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <CustomButton text="Pick Random Restaurant" onPress={this.pickRandom} />

        {picked && (
          <Text style={styles.result}>Choice: {picked}</Text>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, alignItems: "center" },
  header: { fontSize: 28, marginBottom: 20 },
  section: { fontSize: 22, marginTop: 10, marginBottom: 5 },
  listItem: {
    padding: 10,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    width: "100%"
  },
  selected: { backgroundColor: "#e6ffe6" },
  vetoed: { backgroundColor: "#ffe6e6" },
  itemName: { fontSize: 18 },
  empty: { fontSize: 16, color: "#666", marginBottom: 10 },
  result: { fontSize: 24, marginTop: 20, color: "green" }
});
