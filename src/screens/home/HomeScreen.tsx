import { StackScreenProps } from '@react-navigation/stack';
import { useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/RootNavigator';

type Props = StackScreenProps<RootStackParamList, 'Home'>;

type CardItem = {
  id: string;
  title: string;
  status: 'Active' | 'Review';
  link: string;
  holder: string;
  last4: string;
};

type CardDetailsModalProps = {
  card: CardItem | null;
  visible: boolean;
  onClose: () => void;
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 56;
const CARD_GAP = 12;

const INITIAL_CARDS: CardItem[] = [
  {
    id: '1',
    title: 'KORPORATIV',
    status: 'Active',
    link: 'https://insyde.app/link/korporativ-card',
    holder: 'Aylin Mammadova',
    last4: '4821',
  },
  {
    id: '2',
    title: 'MARKETINQ',
    status: 'Review',
    link: 'https://insyde.app/link/marketing-card',
    holder: 'Murad Aliyev',
    last4: '1048',
  },
  {
    id: '3',
    title: 'TEDARUK',
    status: 'Active',
    link: 'https://insyde.app/link/procurement-card',
    holder: 'Nigar Hasanli',
    last4: '9032',
  },
];

const STAT_CARDS = [
  {
    key: 'instagram',
    title: 'Instagram',
    value: '939',
    delta: '+5%',
    icon: 'IG',
    iconColor: '#E1306C',
    iconBg: '#E1306C22',
    deltaColor: '#22C55E',
  },
  {
    key: 'facebook',
    title: 'Facebook',
    value: '320',
    delta: '-1%',
    icon: 'f',
    iconColor: '#1877F2',
    iconBg: '#1877F222',
    deltaColor: '#EF4444',
  },
  {
    key: 'behance',
    title: 'Behance',
    value: '472',
    delta: '+5%',
    icon: 'Be',
    iconColor: '#1769FF',
    iconBg: '#1769FF22',
    deltaColor: '#22C55E',
  },
  {
    key: 'linkedin',
    title: 'LinkedIn',
    value: '947',
    delta: '+9%',
    icon: 'in',
    iconColor: '#0A66C2',
    iconBg: '#0A66C222',
    deltaColor: '#22C55E',
  },
];

const SHORTCUT_CARDS = [
  { key: 'link', title: 'Link', value: '847', icon: 'LK' },
  { key: 'qr', title: 'QR Scan', value: '372', icon: 'QR' },
  { key: 'card', title: 'Card', value: '352', icon: 'CD' },
];

export function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [cards, setCards] = useState<CardItem[]>(INITIAL_CARDS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);
  const [showAddCard, setShowAddCard] = useState(false);

  const activeCard = cards[activeIndex] ?? cards[0];

  const openActiveCard = () => {
    if (activeCard) {
      setSelectedCard(activeCard);
    }
  };

  const handleMomentumEnd = (offsetX: number) => {
    const nextIndex = Math.round(offsetX / (CARD_WIDTH + CARD_GAP));
    setActiveIndex(Math.max(0, Math.min(nextIndex, cards.length - 1)));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#171719" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Pressable
            style={styles.addCardButton}
            onPress={() => setShowAddCard(true)}
          >
            <Text style={styles.addCardButtonText}>+ Kart elave et</Text>
          </Pressable>

          <Pressable
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.settingsButtonText}>⚙</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          pagingEnabled={false}
          snapToInterval={CARD_WIDTH + CARD_GAP}
          decelerationRate="fast"
          snapToAlignment="start"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
          onMomentumScrollEnd={event =>
            handleMomentumEnd(event.nativeEvent.contentOffset.x)
          }
        >
          {cards.map((card, index) => (
            <Pressable
              key={card.id}
              style={[
                styles.heroCard,
                index !== cards.length - 1 && styles.heroCardGap,
              ]}
              onPress={() => setSelectedCard(card)}
            >
              <Text style={styles.heroBrand}>Insyde</Text>

              <View style={styles.heroFooter}>
                <View>
                  <Text style={styles.heroMetaLabel}>PLAN</Text>
                  <Text style={styles.heroMetaValue}>* {card.title}</Text>
                </View>

                <View style={styles.heroStatusWrap}>
                  <Text style={styles.heroMetaLabel}>STATUS</Text>
                  <View style={styles.statusRow}>
                    <View
                      style={
                        card.status === 'Active'
                          ? styles.statusDotActive
                          : styles.statusDotReview
                      }
                    />
                    <Text style={styles.heroMetaValue}>{card.status}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.heroPager}>
          {cards.map((card, index) => (
            <View
              key={card.id}
              style={
                index === activeIndex
                  ? styles.heroPagerDotActive
                  : styles.heroPagerDotMuted
              }
            />
          ))}
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Statistika</Text>

          <Pressable
            style={styles.sectionChip}
            onPress={() =>
              Alert.alert('Profil', 'Etrafli baxis burada acilacaq')
            }
          >
            <Text style={styles.sectionChipText}>etrafli bax</Text>
          </Pressable>
        </View>

        <View style={styles.statGrid}>
          {STAT_CARDS.map(item => (
            <View key={item.key} style={styles.statCard}>
              <View style={styles.statHeader}>
                <View
                  style={[
                    styles.statIconWrap,
                    { backgroundColor: item.iconBg },
                  ]}
                >
                  <Text
                    style={[styles.statIconText, { color: item.iconColor }]}
                  >
                    {item.icon}
                  </Text>
                </View>
                <Text style={styles.statTitle}>{item.title}</Text>
              </View>

              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={[styles.statDelta, { color: item.deltaColor }]}>
                  ↗ {item.delta}
                </Text>
              </View>

              <Text style={styles.statUnit}>baxis</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Kecidler</Text>

        <View style={styles.balanceCard}>
          <View style={styles.balanceIconWrap}>
            <Text style={styles.balanceIconText}>◎</Text>
          </View>

          <View>
            <Text style={styles.balanceValue}>2.194</Text>
            <Text style={styles.balanceLabel}>Umumi profil baxis</Text>
          </View>
        </View>

        <View style={styles.shortcutRow}>
          {SHORTCUT_CARDS.map(item => (
            <Pressable
              key={item.key}
              style={styles.shortcutCard}
              onPress={() => {
                if (
                  item.key === 'card' ||
                  item.key === 'qr' ||
                  item.key === 'link'
                ) {
                  openActiveCard();
                }
              }}
            >
              <View style={styles.shortcutIconWrap}>
                <Text style={styles.shortcutIconText}>{item.icon}</Text>
              </View>

              <Text style={styles.shortcutTitle}>{item.title}</Text>
              <Text style={styles.shortcutValue}>{item.value}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <CardDetailsModal
        card={selectedCard}
        visible={Boolean(selectedCard)}
        onClose={() => setSelectedCard(null)}
      />

      <AddCardModal
        visible={showAddCard}
        onClose={() => setShowAddCard(false)}
        onAdd={title =>
          setCards(prev => [
            ...prev,
            {
              id: String(Date.now()),
              title: title.toUpperCase(),
              status: 'Active',
              link: `https://insyde.app/link/${title
                .toLowerCase()
                .replace(/\s+/g, '-')}`,
              holder: 'Yeni istifadəçi',
              last4: String(Math.floor(1000 + Math.random() * 9000)),
            },
          ])
        }
      />
    </SafeAreaView>
  );
}

function CardDetailsModal({ card, visible, onClose }: CardDetailsModalProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState<'qr' | 'link'>('qr');
  const [copied, setCopied] = useState(false);

  const currentLink = useMemo(() => card?.link ?? '', [card]);
  const isLandscapeLike = width > height || width >= 768;
  const mobileCardHeight = Math.max(250, Math.min(height * 0.5, 360));
  const mobilePanelMinHeight = Math.max(132, Math.min(height * 0.2, 180));

  if (!card) {
    return null;
  }

  const handleCopyLink = async () => {
    try {
      await Share.share({ message: currentLink });
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      Alert.alert('Link', currentLink);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView style={detailStyles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#171719" />

        <View style={[detailStyles.header, { paddingTop: insets.top + 4 }]}>
          <Pressable style={detailStyles.backButton} onPress={onClose}>
            <Text style={detailStyles.backButtonText}>‹</Text>
          </Pressable>

          <Text style={detailStyles.headerTitle}>Kart Detalları</Text>

          <View style={detailStyles.headerSpacer} />
        </View>

        {isLandscapeLike ? (
          <View
            style={[
              detailStyles.splitWrap,
              { paddingBottom: insets.bottom + 14 },
            ]}
          >
            <View style={detailStyles.leftSide}>
              <View style={detailStyles.previewCardLandscape}>
                <Text style={detailStyles.previewBrandLandscape}>Insyde</Text>

                <View style={detailStyles.previewBottomMeta}>
                  <View>
                    <Text style={detailStyles.previewMetaLabel}>PLAN</Text>
                    <Text style={detailStyles.previewMetaValue}>
                      {card.title}
                    </Text>
                  </View>

                  <View style={detailStyles.previewMetaRight}>
                    <Text style={detailStyles.previewMetaLabel}>STATUS</Text>
                    <View style={detailStyles.previewStatusRow}>
                      <View
                        style={
                          card.status === 'Active'
                            ? detailStyles.statusDotActive
                            : detailStyles.statusDotReview
                        }
                      />
                      <Text style={detailStyles.previewMetaValue}>
                        {card.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            <View style={detailStyles.rightSide}>
              <View style={detailStyles.tabWrapVertical}>
                <Pressable
                  style={[
                    detailStyles.sideTabButton,
                    activeTab === 'qr' && detailStyles.sideTabButtonActive,
                  ]}
                  onPress={() => setActiveTab('qr')}
                >
                  <Text
                    style={[
                      detailStyles.sideTabButtonText,
                      activeTab === 'qr' &&
                        detailStyles.sideTabButtonTextActive,
                    ]}
                  >
                    QR kod
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    detailStyles.sideTabButton,
                    activeTab === 'link' && detailStyles.sideTabButtonActive,
                  ]}
                  onPress={() => setActiveTab('link')}
                >
                  <Text
                    style={[
                      detailStyles.sideTabButtonText,
                      activeTab === 'link' &&
                        detailStyles.sideTabButtonTextActive,
                    ]}
                  >
                    Link
                  </Text>
                </Pressable>
              </View>

              <View style={detailStyles.sidePanel}>
                {activeTab === 'qr' ? (
                  <>
                    <View style={detailStyles.qrFrameLandscape}>
                      <QRCodeGraphic />
                    </View>
                    <Text style={detailStyles.sideHint}>
                      Skan edərək məlumatları əldə edin
                    </Text>
                  </>
                ) : (
                  <>
                    <View style={detailStyles.linkPanelBoxLandscape}>
                      <Text style={detailStyles.linkTextLandscape}>
                        {currentLink}
                      </Text>
                    </View>

                    <Pressable
                      style={detailStyles.copyButtonLandscape}
                      onPress={handleCopyLink}
                    >
                      <Text style={detailStyles.copyButtonTextLandscape}>
                        {copied ? 'Kopyalandı' : 'Linki kopyala'}
                      </Text>
                    </Pressable>
                  </>
                )}
              </View>
            </View>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              detailStyles.mobileContent,
              { paddingBottom: insets.bottom + 20 },
            ]}
          >
            <View style={[detailStyles.previewCard, { height: mobileCardHeight }]}>
              <Text style={detailStyles.previewBrand}>Insyde</Text>
            </View>

            <View style={detailStyles.tabWrap}>
              <Pressable
                style={[
                  detailStyles.tabButton,
                  activeTab === 'qr' && detailStyles.tabButtonActive,
                ]}
                onPress={() => setActiveTab('qr')}
              >
                <Text
                  style={[
                    detailStyles.tabButtonText,
                    activeTab === 'qr' && detailStyles.tabButtonTextActive,
                  ]}
                >
                  QR kod
                </Text>
              </Pressable>

              <Pressable
                style={[
                  detailStyles.tabButton,
                  activeTab === 'link' && detailStyles.tabButtonActive,
                ]}
                onPress={() => setActiveTab('link')}
              >
                <Text
                  style={[
                    detailStyles.tabButtonText,
                    activeTab === 'link' && detailStyles.tabButtonTextActive,
                  ]}
                >
                  Link
                </Text>
              </Pressable>
            </View>

            {activeTab === 'link' ? (
              <View style={[detailStyles.panel, { minHeight: mobilePanelMinHeight }]}>
                <View style={detailStyles.linkPanelBox}>
                  <Text style={detailStyles.linkText}>{currentLink}</Text>
                </View>

                <Pressable
                  style={detailStyles.copyButton}
                  onPress={handleCopyLink}
                >
                  <Text style={detailStyles.copyButtonText}>
                    {copied ? 'Link kopyalandı' : 'Linki kopyala'}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <View style={[detailStyles.panel, { minHeight: mobilePanelMinHeight }]}>
                <View style={detailStyles.qrFrame}>
                  <QRCodeGraphic />
                </View>

                <Text style={detailStyles.panelHint}>
                  Skan edərək məlumatları əldə edin
                </Text>
              </View>
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}

function QRCodeGraphic() {
  const pattern = [
    '111111001011',
    '100001011101',
    '101101010001',
    '101101001111',
    '101101111001',
    '100001010101',
    '111111001111',
    '000000010000',
    '111001111011',
    '001010001101',
    '111111101001',
    '100010001111',
  ];

  return (
    <View style={detailStyles.qrGrid}>
      {pattern.map((row, rowIndex) => (
        <View key={rowIndex} style={detailStyles.qrRow}>
          {row.split('').map((cell, cellIndex) => (
            <View
              key={`${rowIndex}-${cellIndex}`}
              style={[
                detailStyles.qrCell,
                cell === '1'
                  ? detailStyles.qrCellFilled
                  : detailStyles.qrCellEmpty,
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

function AddCardModal({
  visible,
  onClose,
  onAdd,
}: {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string) => void;
}) {
  const [title, setTitle] = useState('');

  const submit = () => {
    if (!title.trim()) {
      return;
    }

    onAdd(title.trim());
    setTitle('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={sheetStyles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={sheetStyles.keyboardWrap}
        >
          <View style={sheetStyles.sheet}>
            <View style={sheetStyles.handle} />
            <Text style={sheetStyles.title}>Yeni kart əlavə et</Text>
            <Text style={sheetStyles.subtitle}>Kartınıza ad verin</Text>

            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Məsələn: Sales Card"
              placeholderTextColor="#6B6C74"
              style={sheetStyles.input}
              autoFocus
            />

            <Pressable
              style={[
                sheetStyles.button,
                !title.trim() && sheetStyles.buttonDisabled,
              ]}
              disabled={!title.trim()}
              onPress={submit}
            >
              <Text style={sheetStyles.buttonText}>Əlavə et</Text>
            </Pressable>

            <Pressable style={sheetStyles.cancelButton} onPress={onClose}>
              <Text style={sheetStyles.cancelText}>Bağla</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#171719',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#171719',
  },
  content: {
    paddingHorizontal: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  addCardButton: {
    backgroundColor: '#F0A419',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  addCardButtonText: {
    color: '#1B1B1D',
    fontSize: 12,
    fontWeight: '700',
  },
  settingsButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#37383E',
    backgroundColor: '#212226',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsButtonText: {
    color: '#E5E7EB',
    fontSize: 15,
  },
  carouselContent: {
    paddingRight: 20,
  },
  heroCard: {
    width: CARD_WIDTH,
    backgroundColor: '#111214',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#6D4C11',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 12,
  },
  heroCardGap: {
    marginRight: CARD_GAP,
  },
  heroBrand: {
    color: '#D4A82F',
    fontSize: 44,
    fontWeight: '800',
    marginBottom: 36,
    letterSpacing: -1.2,
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  heroMetaLabel: {
    color: '#6A6B73',
    fontSize: 8,
    marginBottom: 5,
    letterSpacing: 1,
  },
  heroMetaValue: {
    color: '#F9FAFB',
    fontSize: 11,
    fontWeight: '600',
  },
  heroStatusWrap: {
    alignItems: 'flex-end',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDotActive: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
    backgroundColor: '#16A34A',
  },
  statusDotReview: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
    backgroundColor: '#F59E0B',
  },
  heroPager: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 18,
  },
  heroPagerDotMuted: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3A3B41',
    marginHorizontal: 3,
  },
  heroPagerDotActive: {
    width: 18,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F0A419',
    marginHorizontal: 3,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F9FAFB',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  sectionChip: {
    backgroundColor: '#2C220E',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  sectionChipText: {
    color: '#F0A419',
    fontSize: 11,
    fontWeight: '700',
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    width: '48.3%',
    backgroundColor: '#232428',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2E2F35',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconWrap: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  statIconText: {
    fontSize: 8,
    fontWeight: '800',
  },
  statTitle: {
    color: '#D1D5DB',
    fontSize: 10,
    fontWeight: '500',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 33,
    marginRight: 8,
  },
  statDelta: {
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 5,
  },
  statUnit: {
    color: '#8D8F98',
    fontSize: 11,
    marginTop: 2,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#232428',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#9F7318',
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 12,
  },
  balanceIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F0A419',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  balanceIconText: {
    color: '#1B1B1D',
    fontSize: 14,
    fontWeight: '700',
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 32,
  },
  balanceLabel: {
    color: '#8D8F98',
    fontSize: 12,
    marginTop: 2,
  },
  shortcutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shortcutCard: {
    width: '31%',
    backgroundColor: '#232428',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2E2F35',
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  shortcutIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#4A4B52',
    backgroundColor: '#1C1D21',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  shortcutIconText: {
    color: '#F3F4F6',
    fontSize: 10,
    fontWeight: '800',
  },
  shortcutTitle: {
    color: '#8D8F98',
    fontSize: 11,
    marginBottom: 8,
  },
  shortcutValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 32,
  },
});

const detailStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#171719',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingBottom: 12,
  },
  backButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#24252A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#F3F4F6',
    fontSize: 20,
    lineHeight: 22,
    marginTop: -1,
  },
  headerTitle: {
    color: '#F9FAFB',
    fontSize: 13,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 28,
  },

  mobileContent: {
    paddingHorizontal: 10,
    flexGrow: 1,
  },
  previewCard: {
    borderRadius: 14,
    backgroundColor: '#0B0B0C',
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1E1E21',
  },
  previewBrand: {
    color: '#D4A82F',
    fontSize: 60,
    fontWeight: '400',
    transform: [{ rotate: '90deg' }],
  },
  tabWrap: {
    flexDirection: 'row',
    backgroundColor: '#1B1C20',
    borderRadius: 14,
    padding: 4,
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  tabButton: {
    width: '49%',
    height: 40,
    borderRadius: 10,
    backgroundColor: '#2B2C32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#D4A82F',
  },
  tabButtonText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '500',
  },
  tabButtonTextActive: {
    color: '#1B1B1D',
    fontWeight: '700',
  },
  panel: {
    backgroundColor: '#1F2024',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkPanelBox: {
    width: '100%',
    backgroundColor: '#2B2C32',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 12,
  },
  linkText: {
    color: '#D1D5DB',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
  copyButton: {
    minWidth: 130,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#D4A82F',
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyButtonText: {
    color: '#1B1B1D',
    fontSize: 12,
    fontWeight: '700',
  },
  qrFrame: {
    width: 106,
    height: 106,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  panelHint: {
    color: '#B3B5BC',
    fontSize: 10,
    textAlign: 'center',
  },

  splitWrap: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
    gap: 10,
  },
  leftSide: {
    flex: 3,
  },
  rightSide: {
    flex: 1,
  },
  previewCardLandscape: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#0B0B0C',
    borderWidth: 1,
    borderColor: '#1E1E21',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  previewBrandLandscape: {
    color: '#D4A82F',
    fontSize: 72,
    fontWeight: '400',
    transform: [{ rotate: '90deg' }],
  },
  previewBottomMeta: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  previewMetaLabel: {
    color: '#6A6B73',
    fontSize: 8,
    marginBottom: 4,
    letterSpacing: 1,
  },
  previewMetaValue: {
    color: '#F9FAFB',
    fontSize: 11,
    fontWeight: '600',
  },
  previewMetaRight: {
    alignItems: 'flex-end',
  },
  previewStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabWrapVertical: {
    backgroundColor: '#1B1C20',
    borderRadius: 14,
    padding: 4,
    marginBottom: 10,
  },
  sideTabButton: {
    height: 40,
    borderRadius: 10,
    backgroundColor: '#2B2C32',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  sideTabButtonActive: {
    backgroundColor: '#D4A82F',
  },
  sideTabButtonText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '500',
  },
  sideTabButtonTextActive: {
    color: '#1B1B1D',
    fontWeight: '700',
  },
  sidePanel: {
    flex: 1,
    backgroundColor: '#1F2024',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrFrameLandscape: {
    width: 110,
    height: 110,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sideHint: {
    color: '#B3B5BC',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 14,
  },
  linkPanelBoxLandscape: {
    width: '100%',
    backgroundColor: '#2B2C32',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 14,
    marginBottom: 10,
  },
  linkTextLandscape: {
    color: '#D1D5DB',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
  copyButtonLandscape: {
    width: '100%',
    minHeight: 36,
    borderRadius: 10,
    backgroundColor: '#D4A82F',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  copyButtonTextLandscape: {
    color: '#1B1B1D',
    fontSize: 12,
    fontWeight: '700',
  },

  statusDotActive: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
    backgroundColor: '#16A34A',
  },
  statusDotReview: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
    backgroundColor: '#F59E0B',
  },

  qrGrid: {
    padding: 6,
  },
  qrRow: {
    flexDirection: 'row',
  },
  qrCell: {
    width: 6,
    height: 6,
  },
  qrCellFilled: {
    backgroundColor: '#D4A82F',
  },
  qrCellEmpty: {
    backgroundColor: '#FFFFFF',
  },
});

const sheetStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  keyboardWrap: {
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#1E1F23',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: Platform.OS === 'ios' ? 26 : 18,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#42434A',
    marginBottom: 18,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: '#8D8F98',
    fontSize: 13,
    marginTop: 6,
    marginBottom: 16,
  },
  input: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#36373E',
    backgroundColor: '#24252A',
    paddingHorizontal: 14,
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 14,
  },
  button: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#F0A419',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#736120',
  },
  buttonText: {
    color: '#1B1B1D',
    fontSize: 15,
    fontWeight: '700',
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    height: 42,
  },
  cancelText: {
    color: '#E5E7EB',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default HomeScreen;
