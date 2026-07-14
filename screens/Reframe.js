import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Animated,
} from 'react-native';
import { colors, spacing, radius, shadow } from '../theme';

const AFFIRMATIONS = [
  { text: "Asking for help is a sign of self-respect and self-awareness.", category: "Courage" },
  { text: "Changing my mind is a strength, not a weakness.", category: "Growth" },
  { text: "Every decision I make is supported by my whole and inarguable experience.", category: "Trust" },
  { text: "I affirm and encourage others, as I do myself.", category: "Connection" },
  { text: "I am allowed to ask for what I want and what I need.", category: "Worth" },
  { text: "I am allowed to feel good.", category: "Worth" },
  { text: "I am capable of balancing ease and effort in my life.", category: "Balance" },
  { text: "I am complete as I am, others simply support me.", category: "Worth" },
  { text: "I am doing the work that works for me.", category: "Growth" },
  { text: "I am good and getting better.", category: "Growth" },
  { text: "I am growing and I am going at my own pace.", category: "Growth" },
  { text: "I am held and supported by those who love me.", category: "Connection" },
  { text: "I am in charge of how I feel and I choose to feel happy.", category: "Strength" },
  { text: "I am loved and worthy.", category: "Worth" },
  { text: "I am more than my circumstances dictate.", category: "Strength" },
  { text: "I am open to healing.", category: "Healing" },
  { text: "I am optimistic because today is a new day.", category: "Hope" },
  { text: "I am peaceful and whole.", category: "Peace" },
  { text: "I am safe and surrounded by love and support.", category: "Connection" },
  { text: "I am still learning so it's okay to make mistakes.", category: "Growth" },
  { text: "I am worthy of investing in myself.", category: "Worth" },
  { text: "I belong here, and I deserve to take up space.", category: "Worth" },
  { text: "I breathe in healing, I exhale the painful things that burden my heart.", category: "Healing" },
  { text: "I breathe in trust, I exhale doubt.", category: "Trust" },
  { text: "I can be soft in my heart and firm in my boundaries.", category: "Strength" },
  { text: "I celebrate the good qualities in others and myself.", category: "Connection" },
  { text: "I deserve self-respect and a clean space.", category: "Worth" },
  { text: "I do not have to linger in dark places; there is help for me here.", category: "Hope" },
  { text: "I embrace change seamlessly and rise to the new opportunity it presents.", category: "Growth" },
  { text: "I grow towards my interests, like a plant reaching for the sun.", category: "Growth" },
  { text: "I have everything I need to succeed.", category: "Strength" },
  { text: "I look forward to tomorrow and the opportunities that await me.", category: "Hope" },
  { text: "I release the fears that do not serve me.", category: "Healing" },
  { text: "I strive for joy, not for perfection.", category: "Peace" },
  { text: "I welcome what is, I welcome what comes.", category: "Trust" },
  { text: "I will allow myself to evolve.", category: "Growth" },
  { text: "Letting go creates space for opportunities to come.", category: "Healing" },
  { text: "My feelings deserve names, deserve recognition, deserve to be felt.", category: "Healing" },
  { text: "My life is not a race or competition.", category: "Peace" },
  { text: "My sensitivity is beautiful, and my feelings and emotions are valid.", category: "Worth" },
  { text: "Saying 'no' is an act of self-affirmation, too.", category: "Strength" },
  { text: "Sometimes the work is resting.", category: "Balance" },
  { text: "There is growth in stillness.", category: "Peace" },
  { text: "There is room for me at the table.", category: "Worth" },
  { text: "Today is an opportunity to grow and learn.", category: "Hope" },
  { text: "When I forgive myself, I free myself.", category: "Healing" },
  { text: "When I release shame, I move into myself more beautifully.", category: "Healing" },
  { text: "When I speak my needs, I receive them abundantly.", category: "Courage" },
  { text: "Words may shape me, but they do not make me. I am here already.", category: "Strength" },
  { text: "My heart knows its own way.", category: "Trust" },
];

const CATEGORIES = ['All', ...Array.from(new Set(AFFIRMATIONS.map(a => a.category))).sort()];

const CATEGORY_COLORS = {
  All: colors.primary,
  Courage: '#B85C38',
  Growth: '#3D6B4F',
  Trust: '#7A5C8B',
  Connection: '#C4813A',
  Worth: '#C4813A',
  Balance: '#5A8C6A',
  Healing: '#7A9E7E',
  Hope: '#E8A85A',
  Peace: '#8BB89A',
  Strength: '#3D6B4F',
};

const getRandom = (category) => {
  const pool = category === 'All'
    ? AFFIRMATIONS
    : AFFIRMATIONS.filter(a => a.category === category);
  return pool[Math.floor(Math.random() * pool.length)];
};

export default function Reframe() {
  const [category, setCategory] = useState('All');
  const [current, setCurrent] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  const getNew = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
    setCurrent(getRandom(category));
  };

  const toggleFavorite = () => {
    if (!current) return;
    const alreadySaved = favorites.some(f => f.text === current.text);
    if (alreadySaved) {
      setFavorites(favorites.filter(f => f.text !== current.text));
    } else {
      setFavorites([...favorites, current]);
    }
  };

  const isFavorite = current && favorites.some(f => f.text === current.text);
  const accentColor = CATEGORY_COLORS[category] || colors.primary;

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Reframe</Text>
        <Text style={styles.subheading}>
          A fresh thought when you need one most
        </Text>

        {/* Category filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.filterChip,
                category === cat && { backgroundColor: CATEGORY_COLORS[cat] || colors.primary },
              ]}
              onPress={() => {
                setCategory(cat);
                setCurrent(null);
              }}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterChipText,
                  category === cat && styles.filterChipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Affirmation card */}
        <Animated.View style={[styles.card, { borderTopColor: accentColor, opacity: fadeAnim }]}>
          {current ? (
            <>
              <Text style={[styles.categoryBadge, { color: accentColor }]}>
                {current.category}
              </Text>
              <Text style={styles.affirmationText}>{current.text}</Text>
              <TouchableOpacity onPress={toggleFavorite} style={styles.favoriteBtn}>
                <Text style={[styles.favoriteBtnText, { color: accentColor }]}>
                  {isFavorite ? '★ Saved' : '☆ Save this'}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.placeholder}>
              Tap below to receive your affirmation 🌿
            </Text>
          )}
        </Animated.View>

        {/* Get affirmation button */}
        <TouchableOpacity
          style={[styles.mainButton, { backgroundColor: accentColor }]}
          onPress={getNew}
          activeOpacity={0.85}
        >
          <Text style={styles.mainButtonText}>
            {current ? '↻  New Affirmation' : '✨  Get Affirmation'}
          </Text>
        </TouchableOpacity>

        {/* Favorites section */}
        {favorites.length > 0 && (
          <View style={styles.favoritesSection}>
            <TouchableOpacity
              onPress={() => setShowFavorites(!showFavorites)}
              style={styles.favoritesToggle}
            >
              <Text style={styles.favoritesToggleText}>
                ★ Saved ({favorites.length}) {showFavorites ? '▲' : '▼'}
              </Text>
            </TouchableOpacity>
            {showFavorites && favorites.map((fav, i) => (
              <View key={i} style={styles.favoriteItem}>
                <Text style={styles.favoriteItemText}>"{fav.text}"</Text>
                <Text style={[styles.favoriteItemCategory, { color: CATEGORY_COLORS[fav.category] }]}>
                  {fav.category}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? 25 : 0 },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  scroll: { flex: 1 },
  heading: {
    fontSize: 28,
    fontFamily: 'Georgia',
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subheading: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  filterScroll: {
    marginBottom: spacing.lg,
    marginHorizontal: -spacing.lg,
    flexGrow: 0,
    flexShrink: 0,
    height: 42,
  },
  filterContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.backgroundDeep,
    borderWidth: 1,
    borderColor: colors.border,
    height: 34,
    justifyContent: 'center',
  },
  filterChipText: { fontSize: 13, color: colors.textMuted, fontWeight: '500' },
  filterChipTextActive: { color: '#fff', fontWeight: '700' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    borderTopWidth: 4,
    minHeight: 160,
    justifyContent: 'center',
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  categoryBadge: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },
  affirmationText: {
    fontSize: 20,
    fontFamily: 'Georgia',
    color: colors.text,
    lineHeight: 32,
    fontStyle: 'italic',
    marginBottom: spacing.lg,
  },
  placeholder: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 24,
  },
  favoriteBtn: { alignSelf: 'flex-end' },
  favoriteBtnText: { fontSize: 14, fontWeight: '600' },
  mainButton: {
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadow.button,
  },
  mainButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
  },
  favoritesSection: {
    backgroundColor: colors.surfaceWarm,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  favoritesToggle: { paddingVertical: spacing.xs },
  favoritesToggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: spacing.sm,
  },
  favoriteItem: {
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  favoriteItemText: {
    fontSize: 14,
    color: colors.text,
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 4,
  },
  favoriteItemCategory: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});