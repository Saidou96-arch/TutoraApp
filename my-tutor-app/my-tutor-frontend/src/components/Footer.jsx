import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.copyrightText}>© Saidou_guiguemde_projet_uvbf_2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  copyrightText: {
    fontSize: 11,
    color: '#999',
  },
});
