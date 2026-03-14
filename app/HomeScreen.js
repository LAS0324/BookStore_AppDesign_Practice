import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookCard from '../components/BookCard';

export default function HomeScreen() {
    return (
        <ScrollView style={styles.container}>
            {/* 第一排書列 */}
            <Text style={styles.sectionTitle}>Popular Books</Text>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.row}>
                <BookCard title="The Psychology of Money" rating="4.8" />
                <BookCard title="Atomic Habits" rating="4.9" />
                <BookCard title="Deep Work" rating="4.7" />
            </ScrollView>

            {/* 第二排書列 */}
            <Text style={styles.sectionTitle}>Newest Arrivals</Text>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.row}>
                <BookCard title="Steve Jobs" rating="4.5" />
                <BookCard title="Elon Musk" rating="4.6" />
                <BookCard title="Zero to One" rating="4.4" />
            </ScrollView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 15 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 10 },
    row: { marginBottom: 20 }, // 這裡的 overflow 預設就是 hidden 且可滑動
    bookCard: { marginRight: 15, width: 120 },
    bookImage: { width: 120, height: 180, borderRadius: 8 },
    bookTitle: { marginTop: 5, fontWeight: '600' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
    ratingText: { marginLeft: 5, fontSize: 12, color: '#666' }
});