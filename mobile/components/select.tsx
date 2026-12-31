import { useState } from "react"
import { colors } from "@/constants/theme"
import { View, Text, StyleSheet, Modal, Pressable, FlatList } from "react-native"
import { FontAwesome, Feather } from "@expo/vector-icons" 

interface SelectOption {
  label: string,
  value: string
}

interface SelectProps {
  label?: string,
  options: SelectOption[] | undefined,
  selectedValue: string,
  onValueChange: (value: string)=> void,
  placeholder?: string
}

export default function Select({ 
  label, options, selectedValue, onValueChange, placeholder="Selecione..." 
}: SelectProps) {

  const [visible, setVisible] = useState<boolean>(false)

  const selectedOption = options?.find((opt)=>{
    return opt.value === selectedValue
  })
  const dispalyText = selectedOption?.label || placeholder

  return (
    <View style={styles.container}>

      <Pressable style={styles.selectButton} onPress={()=> setVisible(true)} >
        <Text style={styles.selectText}>
          {dispalyText}
        </Text>
        <FontAwesome name={visible?"chevron-up":"chevron-down"} color={colors.primary} size={12}/>
      </Pressable>

      <Modal 
        visible={visible} 
        transparent 
        animationType="fade" 
        onRequestClose={()=> setVisible(false)}
      >

        <Pressable style={styles.modalBackground} onPress={()=>setVisible(false)}>

          <View style={styles.modalContent}>
            
            <View style={styles.modalHeader} >
              <Text style={styles.headerTitle}>
                { label || "Selecione uma opção..." }
              </Text>
              <Pressable onPress={()=>setVisible(false)}>
                <Feather name="x" color={colors.primary} size={30} />
              </Pressable>
            </View>

            <FlatList 
              data={options}
              keyExtractor={(item)=>item.value}
              renderItem={({item})=> {
                return (
                  <Pressable 
                    style={[styles.optionItem, item.value === selectedValue && styles.selectedItem]}
                    onPress={()=> {
                      onValueChange(item.value)
                      setVisible(false)
                    }
                    }
                  >
                    <Text style={[styles.optionText, item.value === selectedValue && styles.selectedItem]}>
                      {item.label}
                    </Text>
                  </Pressable>
                )
              }}
            />

          </View>

        </Pressable>

      </Modal>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    color: colors.primary,
    fontSize: 12,
    marginBottom: 4
  },
  selectButton: {
    backgroundColor: colors.backgroundInput,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.gray,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  selectText: {
    color: "#fff",
    fontSize: 16
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(14, 14, 36, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12
  },
  modalContent: {
    backgroundColor: colors.backgroundInput,
    borderWidth: 1,
    borderColor: colors.gray,
    width: "99%",
    maxHeight: "70%",
    maxWidth: 400,
    borderRadius: 8,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#fff"
  },
  headerTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold"
  },
  optionItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: colors.borderColor,
  },
  selectedItem: {
    color: colors.primary,
    backgroundColor: colors.background
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
  }
})