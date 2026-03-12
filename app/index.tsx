import { Text, View, Image, StyleSheet,  TouchableOpacity,  SafeAreaView, StatusBar  } from "react-native";
import React from "react";

export default function App() {
  
  
  const handleExplore = () => {
    console.log("Navegando para o mapa...");
 
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo à ONG Connect!</Text>
        
        <Image 
          source={{ uri: "https://t4.ftcdn.net/jpg/06/21/84/87/360_F_621848755_1Cr8aOuh5TH4c3dK1g8u2dPlmC2kKexP.jpg" }} 
          style={styles.logo} 
        />
        
        <Text style={styles.subtitle}>
          Encontre projetos sociais perto de você e transforme vidas!
        </Text>

        {/* Botão de Ação Principal */}
        <TouchableOpacity 
          style={styles.button} 
          onPress={handleExplore}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Explorar Projetos Próximos</Text>
        </TouchableOpacity>

        {/* Link para Doação Rápida */}
        <TouchableOpacity style={{ marginTop: 20 }}>
          <Text style={{ color: "#fff", textDecorationLine: "underline" }}>
            Quero fazer uma doação rápida
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#802cce", // Mantendo sua cor base
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 100, // Deixa a imagem redonda
    borderWidth: 3,
    borderColor: "#fff",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#e0e0e0",
    marginTop: 20,
    textAlign: "center",
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 40,
    elevation: 5, // Sombra no Android
    shadowColor: "#000", // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: "#802cce",
    fontSize: 18,
    fontWeight: "bold",
  },
});
