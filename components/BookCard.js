import React from 'react';
import { TouchableOpacity, Image, Text, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function BookCard({ title, imageUri, rating, price }) {
    const navigation = useNavigation(); // 取得 navigation 物件

    const handlePress = () => {
        // 使用 React Navigation 的跳轉方式
        navigation.navigate('BookDetail', { title, price, rating });
    };

    return (
        <TouchableOpacity style={styles.card} onPress={handlePress}>
            <Image source={{ uri: imageUri }} style={styles.image} />
            <Text numberOfLines={1} style={styles.title}>{title}</Text>
            <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.ratingText}>{rating}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { marginRight: 15, width: 120 },
    image: { width: 120, height: 180, borderRadius: 10 },
    title: { marginTop: 8, fontWeight: 'bold', fontSize: 14 },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    ratingText: { marginLeft: 4, fontSize: 12, color: '#666' }
});