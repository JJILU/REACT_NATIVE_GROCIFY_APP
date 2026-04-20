import { Image } from "expo-image";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-red-400 text-xl font-bold">My Text should turn blue or green</Text>
      <Link href={"/about"}>About</Link>
      <Link href={"/contact"}>Contact</Link>
      <Image
        // source={require("../assets/images/icon.png")}
        source={"https://images.pexels.com/photos/21352847/pexels-photo-21352847.jpeg"}
        style={{ width: 200, height: 200,borderRadius:50 }}
      />
    </View>
  );
}
