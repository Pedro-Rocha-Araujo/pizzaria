import { View, Text, Button } from "react-native"
import { useAuthContext } from "../contexts/AuthContext"

export default function Dashboard() {
  const { signOut } = useAuthContext()
  return (
    <View>
      <Text>Login</Text>
      <Button 
        title="Sair" 
        onPress={signOut}
      />
    </View>
  )
}