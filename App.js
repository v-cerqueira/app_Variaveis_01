import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

// ─────────────────────────────────────────────
// VARIÁVEIS DE TEXTO
// ─────────────────────────────────────────────
const textTitulo = 'VARIÁVEIS EM REACT NATIVE';

const textCorpo =
  'Variáveis são espaços de memória do computador destinados a dados que são manipulados e alterados durante a execução de um algoritmo.\nLogo, para que o resultado seja o esperado, é preciso considerar o tipo de dados que será armazenado e também definir o nome das variáveis.';

const textRodapeNome = 'Vinicius Cerqueira Silva';
const textRodapeAno  = '2026';

// ─────────────────────────────────────────────
// VARIÁVEIS DE CORES
// ─────────────────────────────────────────────
const corFundoTela   = '#87CEEB'; // azul céu — fundo geral
const corFundoTitulo = '#5BB8D4'; // azul médio — caixa do título
const corFundoCorpo  = '#A8DCF0'; // azul claro — caixa do texto
const corFundoRodape = '#5BB8D4'; // azul médio — rodapé

const corFonteTitulo = '#1A3A4A'; // azul escuro
const corFonteCorpo  = '#1A3A4A';
const corFonteNome   = '#CC0000'; // vermelho
const corFonteAno    = '#1A3A4A';

// ─────────────────────────────────────────────
// VARIÁVEIS DE FONTE
// ─────────────────────────────────────────────
const tamanhoFonteTitulo = 20;
const tamanhoFonteCorpo  = 15;
const tamanhoFonteNome   = 18;
const tamanhoFonteAno    = 22;

// ─────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────
export default function App() {
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: corFundoTela }]}>
      <StatusBar barStyle="dark-content" backgroundColor={corFundoTela} />

      <View style={styles.container}>

        {/* ── CAIXA DO TÍTULO ── */}
        <View style={[styles.boxTitulo, { backgroundColor: corFundoTitulo }]}>
          <Text
            style={[
              styles.titulo,
              {
                color: corFonteTitulo,
                fontSize: tamanhoFonteTitulo,
              },
            ]}
          >
            {textTitulo}
          </Text>
        </View>

        {/* ── ESPAÇO ENTRE TÍTULO E CORPO ── */}
        <View style={styles.espacoCentral} />

        {/* ── CAIXA DO CORPO ── */}
        <View style={[styles.boxCorpo, { backgroundColor: corFundoCorpo }]}>
          <Text
            style={[
              styles.corpoTexto,
              {
                color: corFonteCorpo,
                fontSize: tamanhoFonteCorpo,
              },
            ]}
          >
            {textCorpo}
          </Text>
        </View>

        {/* ── ESPAÇO FLEXÍVEL EMPURRA RODAPÉ PARA BAIXO ── */}
        <View style={styles.espacoInferior} />

        {/* ── RODAPÉ ── */}
        <View style={[styles.rodape, { backgroundColor: corFundoRodape }]}>
          <Text
            style={[
              styles.rodapeNome,
              {
                color: corFonteNome,
                fontSize: tamanhoFonteNome,
              },
            ]}
          >
            {textRodapeNome}
          </Text>
          <Text
            style={[
              styles.rodapeAno,
              {
                color: corFonteAno,
                fontSize: tamanhoFonteAno,
              },
            ]}
          >
            {textRodapeAno}
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// ESTILOS
// ─────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  /* Título */
  boxTitulo: {
    borderRadius: 12,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  titulo: {
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 30,
  },

  /* Espaço entre título e corpo */
  espacoCentral: {
    height: 20,
  },

  /* Corpo */
  boxCorpo: {
    borderRadius: 12,
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  corpoTexto: {
    textAlign: 'justify',
    lineHeight: 24,
  },

  /* Espaço empurrando o rodapé */
  espacoInferior: {
    flex: 1,
  },

  /* Rodapé */
  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  rodapeNome: {
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  rodapeAno: {
    fontStyle: 'italic',
  },
});