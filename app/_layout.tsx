import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <StatusBar style="light" />
      
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1E1E2E', // cor do topo
          },
          headerTintColor: '#fff', // cor dos textos e botão voltar
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerTitleAlign: 'center',
          animation: 'slide_from_right', // animação na troca de telas
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ 
            title: '🛍️ Produtos',
          }} 
        />
        
        <Stack.Screen 
          name="produto/[id]" 
          options={{ 
            title: '📦 Detalhes do Produto',
          }} 
        />
      </Stack>
    </CartProvider>
  );
}