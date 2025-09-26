// app/(tabs)/index.tsx
import { Image } from 'expo-image';
import React, { useMemo, useRef, useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-deck-swiper';

type Card = {
  id: string | number;
  title: string;
  subtitle?: string;
  image?: any;
  bg?: string;
};

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const initialCards = useMemo<Card[]>(
    () => [
      {
        id: 1,
        title: 'React',
        subtitle: 'Build UIs with components',
        image: require('@/assets/images/partial-react-logo.png'),
        bg: '#0e2d3a',
      },
      {
        id: 2,
        title: 'Expo',
        subtitle: 'Ship faster on iOS/Android/Web',
        image: { uri: 'https://avatars.githubusercontent.com/u/12504344?s=200&v=4' },
        bg: '#1b1b1b',
      },
      {
        id: 3,
        title: 'TypeScript',
        subtitle: 'Safer JavaScript',
        image: { uri: 'https://raw.githubusercontent.com/remojansen/logo.ts/master/ts.png' },
        bg: '#073763',
      },
      {
        id: 4,
        title: 'UpskillHero',
        subtitle: 'Learn in tiny bursts',
        image: { uri: 'https://picsum.photos/400/300?random=4' },
        bg: '#14213d',
      },
    ],
    []
  );

  const [cards, setCards] = useState<Card[]>(initialCards);
  const [deckKey, setDeckKey] = useState(0); // changes to force remount (hard reset)
  const swiperRef = useRef<Swiper<Card> | null>(null);

  const resetDeck = () => {
    setCards(initialCards);      // re-seed data (useful if you mutate/replace cards)
    setDeckKey(k => k + 1);      // remount Swiper so internal index & state reset
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Card Swiper</Text>
        <Text style={styles.headerHint}>RN 0.81.4 • Expo SDK 54</Text>
      </View>

      <View style={styles.swiperWrap}>
        <Swiper
          key={deckKey}                 // <— remount on reset
          ref={(r) => { swiperRef.current = r; }}
          cards={cards}
          cardIndex={0}
          backgroundColor="transparent"
          stackSize={3}
          stackSeparation={12}
          stackScale={10}
          animateCardOpacity
          disableTopSwipe
          disableBottomSwipe
          verticalSwipe={false}
          horizontalSwipe
          overlayOpacityHorizontalThreshold={0.12} 
          onSwipedLeft={(i) => console.log('Nope', cards[i]?.title)}
    onSwipedRight={(i) => console.log('Like', cards[i]?.title)}
    onSwipedAll={() => console.log('All swiped')}
          renderCard={(card) => (card ? <CardView card={card} /> : <EmptyCard />)}
              overlayLabels={{
      left: {
        title: 'NOPE',
        style: {
          label: styles.overlayLeftLabel,
          wrapper: styles.overlayWrapperLeft,
        },
      },
      right: {
        title: 'LIKE',
        style: {
          label: styles.overlayRightLabel,
          wrapper: styles.overlayWrapperRight,
        },
      },
    }}

          cardVerticalMargin={24}
          cardHorizontalMargin={16}
          animateOverlayLabelsOpacity
          
          outputRotationRange={['-10deg', '0deg', '10deg']}
        />
      </View>

      <View style={styles.controls}>
        <RoundButton label="⟲ Reset" onPress={resetDeck} accessibilityLabel="Reset deck" />
        <RoundButton
    label="👈 Left"
    onPress={() => {
      if (swiperRef.current && typeof swiperRef.current.swipeLeft === 'function') {
        swiperRef.current.swipeLeft();       // ✅
      }
    }}
  />
  <RoundButton
    label="👉 Right"
    onPress={() => {
      if (swiperRef.current && typeof swiperRef.current.swipeRight === 'function') {
        swiperRef.current.swipeRight();      // ✅
      }
    }}
  />
      </View>
    </SafeAreaView>
  );
}

function CardView({ card }: { card: Card }) {
  return (
    <View style={[styles.card, { backgroundColor: card.bg ?? '#222' }]}>
      {card.image ? (
        <Image source={card.image} contentFit="cover" transition={200} style={styles.cardImage} />
      ) : null}
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{card.title}</Text>
        {card.subtitle ? <Text style={styles.cardSubtitle}>{card.subtitle}</Text> : null}
      </View>
    </View>
  );
}

function EmptyCard() {
  return (
    <View style={[styles.card, { backgroundColor: '#111' }]}>
      <Text style={styles.empty}>No more cards</Text>
    </View>
  );
}

function RoundButton({
  label,
  onPress,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
}) {
  return (
    <TouchableOpacity accessibilityLabel={accessibilityLabel} style={styles.btn} onPress={onPress}>
      <Text style={styles.btnText}>{label}</Text>
    </TouchableOpacity>
  );
}

const CARD_H = Math.min(520, Math.round(width * 1.25));
const CARD_IMG_H = Math.round(CARD_H * 0.62);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0b151a' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  headerTitle: { color: '#e8f1f4', fontSize: 22, fontWeight: '700' },
  headerHint: { color: '#aac3cc', marginTop: 2 },
  swiperWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: width - 32,
    height: CARD_H,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardImage: { width: '100%', height: CARD_IMG_H },
  cardBody: { flex: 1, padding: 16, justifyContent: 'flex-end' },
  cardTitle: { color: '#ffffff', fontSize: 24, fontWeight: '800', letterSpacing: 0.3 },
  cardSubtitle: { color: '#d4e3e9', marginTop: 6, fontSize: 15 },
  empty: { color: '#c7d8de', textAlign: 'center', marginTop: '50%', fontSize: 16 },
  overlayLeftLabel: {
    borderWidth: 4, borderColor: '#ff6b6b', color: '#ff6b6b',
    fontSize: 24, fontWeight: '900', paddingHorizontal: 12, paddingVertical: 4, textAlign: 'right'
  },
  overlayRightLabel: {
    borderWidth: 4, borderColor: '#6bff8d', color: '#6bff8d',
    fontSize: 24, fontWeight: '900', paddingHorizontal: 12, paddingVertical: 4,
  },
  overlayWrapperLeft: { position: 'absolute', top: 30, left: 20, transform: [{ rotate: '-20deg' }] },
  overlayWrapperRight: { position: 'absolute', top: 30, right: 20, transform: [{ rotate: '20deg' }] },
  controls: {
    flexDirection: 'row', justifyContent: 'space-evenly',
    paddingHorizontal: 12, paddingBottom: 16, gap: 12,
  },
  btn: {
    paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999,
    backgroundColor: '#17323b', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
  },
  btnText: { color: '#e5f2f7', fontWeight: '700', fontSize: 16 },
});
