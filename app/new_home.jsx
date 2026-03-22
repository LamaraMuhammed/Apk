import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Feather } from '@expo/vector-icons';


const DATA = Array(25).fill({ id: "1", title: "Book 10000", type: "Dozen" });
const colors = {
  bg_color: "#000",
  hue: "#2e2e4d",
  white: "white",
  silver: "rgba(226, 226, 226, 0.19)",
  green: '#39b62b',
};

export default function App() {
  const [counts, setCounts] = useState({});
  const [selected, setSelected] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  const [total, setTotal] = useState(0);


  //   const handlePress = (item) => {
  //     setSelectedCount((prev) => prev + 1);
  //     setTotal((prev) => prev + item.price);
  //   };

  //   const renderItem = ({ item }) => (
  //     <TouchableOpacity
  //       style={styles.card}
  //       onPress={() => handlePress(item)}
  //     >
  //       <Text style={styles.title}>{item.title}</Text>
  //       <Text style={styles.price}>₦{item.price}</Text>
  //       <Text style={styles.type}>{item.type}</Text>
  //     </TouchableOpacity>
  //   );

  const increment = (id) => {
    setCounts((prev) => {
      const newVal = (prev[id] || 0) + 1;
      return { ...prev, [id]: newVal };
    });
    setSelected((prev) => prev + 1);
  };

  const renderItem = ({ item }) => {
    const count = counts[item.id] || 0;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.1}
        onPress={() => increment(item.id)}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.type}>{item.type}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg_color }}>
      {/* GRID */}
      <View style={styles.grid_container}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(_, i) => i.toString()}
          numColumns={3}
          contentContainerStyle={styles.list}
        />

        {/* SIDE ACTIONS */}
        <View style={styles.sidePanel}>
          {[3, 5, 10].map((num) => (
            <TouchableOpacity key={num} style={styles.sideBtn}>
              <Text style={styles.sideText}>{num}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={[styles.sideBtn, {backgroundColor: '#39b62b'}]}>
            <Feather name="chevron-left" size={24} color="black" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.sideBtn, {backgroundColor: '#39b62b'}]}>
            <Feather name="chevrons-left" size={24} color="black" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.sideBtn, styles.clearBtn]}>
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 27 }}>C</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Selected Items: {selected}
        </Text>
        <View style={{paddingVertical: 14, flex: 1}}>
          <View style={styles.totalBox}>
            <Text style={styles.totalText}>100000</Text>
          </View>
          <View style={styles.footerBtn}>
            <TouchableOpacity style={styles.totalSideBtn}>
            <Text style={{ fontSize: 17 }}>🎤</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.totalSideBtn}>
            <Text style={{ fontSize: 17 }}>📜</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.totalSideBtn, {marginBottom: 0}]}>
            <Text style={{ fontSize: 17 }}>🧾</Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid_container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: colors.bg_color,
  },

  list: {
    padding: 4,
  },

  card: {
    flex: 1,
    height: 100,
    maxHeight: 100,
    backgroundColor: colors.hue,
    margin: 4,
    borderRadius: 16,
    padding: 16,
    justifyContent: "space-between",

    // 3D Effects
    elevation: 4,
    shadowColor: '#fff',
    shadowOffset: {width: 6, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },

  title: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },

  type: {
    // color: "#333",
    marginTop: 4,
  },

  badge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  badgeText: {
    fontWeight: "bold",
    color: colors.white,
  },

  footer: {
    paddingHorizontal: 10,
    borderTopColor: colors.silver,
    borderWidth: 1,
    backgroundColor: "#1a1a2e89",
    minHeight: 110,
    height: 170,
  },

  footerText: {
    color: "#fff",
    marginTop: 14,
  },

  footerBtn: {
    alignSelf: "flex-end",
    position: "absolute",
    top: -20,
    width: 50,
  },

  totalBox: {
    backgroundColor: colors.bg_color,
    borderColor: colors.silver,
    borderStyle: "solid",
    borderWidth: 1,
    marginRight: 60,
    borderRadius: 16,
    alignItems: "end",
    justifyContent: 'center',
    alignSelf: "stretch",
    overflow: 'scroll',
    flex: 1,
    padding: 14,
  },

  totalText: {
    fontSize: 45,
    fontWeight: "bold",
    color: '#ccc',
    maxWidth: '100%',
    alignSelf: 'flex-end',
  },

  sidePanel: {
    padding: 10,
    alignContent: 'center',
    justifyContent: "space-between",
    backgroundColor: "#1a1a2e89",
    minWidth: 50,
  },

  sideBtn: {
    backgroundColor: colors.hue,
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  sideText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20
  },

  clearBtn: {
    backgroundColor: "red",
    marginBottom: 0,
  },

  totalSideBtn: {
    backgroundColor: colors.hue,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 10,
  },
});