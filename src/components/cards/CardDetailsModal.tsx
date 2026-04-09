import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CardItem } from '../../types';

type CardDetailsModalProps = {
  card: CardItem | null;
  visible: boolean;
  onClose: () => void;
};

export function CardDetailsModal({
  card,
  visible,
  onClose,
}: CardDetailsModalProps) {
  if (!card) {
    return null;
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Kart detallari</Text>
              <Text style={styles.subtitle}>{card.title}</Text>
            </View>
            <Pressable onPress={onClose}>
              <Text style={styles.close}>Bagla</Text>
            </Pressable>
          </View>

          <View style={styles.cardPreview}>
            <Text style={styles.holder}>{card.holder}</Text>
            <Text style={styles.number}>**** {card.last4}</Text>
          </View>

          <InfoRow label="Limit" value={card.limit} />
          <InfoRow label="Xerclenib" value={card.spent} />
          <InfoRow label="Istifade" value={`${card.usagePercent}%`} />
          <InfoRow label="Status" value={card.status} />

          <Text style={styles.summary}>{card.summary}</Text>
        </View>
      </View>
    </Modal>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 16,
  },
  sheet: {
    borderRadius: 24,
    backgroundColor: '#1C1D21',
    padding: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: '#8E9098',
    fontSize: 12,
    marginTop: 4,
  },
  close: {
    color: '#D4A82F',
    fontWeight: '700',
  },
  cardPreview: {
    borderRadius: 18,
    backgroundColor: '#111214',
    padding: 16,
    marginBottom: 16,
  },
  holder: {
    color: '#A3A4AB',
    fontSize: 14,
  },
  number: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 18,
    letterSpacing: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#26272C',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
  },
  infoLabel: {
    color: '#8E9098',
    fontSize: 13,
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  summary: {
    marginTop: 8,
    color: '#B4B5BB',
    fontSize: 13,
    lineHeight: 20,
  },
});
