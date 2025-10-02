import { Redirect } from 'expo-router';

export default function Index() {
    // Redireciona para a tela de login
    //O AuthContext irá gerenciar o estado de autenticação
  return <Redirect href="/(auth)/login" />;
}